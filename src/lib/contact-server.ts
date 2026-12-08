import { createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';

const WINDOW_SECONDS = 15 * 60;
const LIMIT = 5;
const windows = new Map<string, { count: number; expires: number }>();

export function deliveryConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
}

export class RequestTooLarge extends Error {}

export async function contactBody(request: NextRequest) {
  const maxBytes = 32_768;
  if (Number(request.headers.get('content-length')) > maxBytes) throw new RequestTooLarge();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > maxBytes) {
        await reader.cancel();
        throw new RequestTooLarge();
      }
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
  return JSON.parse(text + decoder.decode()) as unknown;
}

export async function contactRateLimit(request: NextRequest) {
  // Trust the platform-managed address on Vercel. Other hosts share a local bucket.
  const ip = (process.env.VERCEL && request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()) || 'local';
  const key = 'portfolio:contact:' + createHash('sha256').update(ip).digest('hex');
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;
  if (url || token) {
    if (!url || !token) throw new Error('Incomplete rate-limit configuration');
    const result = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(['EVAL', "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n", '1', key, String(WINDOW_SECONDS)]),
      signal: AbortSignal.timeout(3500),
      cache: 'no-store',
    });
    if (!result.ok) throw new Error('Rate limit service unavailable');
    const data: { result?: number } = await result.json();
    if (!Number.isInteger(data.result)) throw new Error('Invalid rate limit response');
    return { allowed: Number(data.result) <= LIMIT, retryAfter: WINDOW_SECONDS };
  }

  const now = Date.now();
  for (const [entry, value] of windows) if (value.expires <= now) windows.delete(entry);
  const window = windows.get(key) ?? { count: 0, expires: now + WINDOW_SECONDS * 1000 };
  window.count++;
  windows.set(key, window);
  return { allowed: window.count <= LIMIT, retryAfter: Math.ceil((window.expires - now) / 1000) };
}
