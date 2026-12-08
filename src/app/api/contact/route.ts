import { createHash } from 'node:crypto';
import { type NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
import { profile } from '@/data/profile';
import { contactSchema } from '@/lib/contact-schema';
import { contactBody, contactRateLimit, deliveryConfigured, RequestTooLarge } from '@/lib/contact-server';

const serverSchema = contactSchema.extend({
  website: z.literal('').optional(),
  submissionId: z.uuid(),
});

function reply(message: string, status: number, headers: Record<string, string> = {}) {
  return NextResponse.json({ message }, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

export async function POST(request: NextRequest) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return reply('Please use the contact page to submit this form.', 403);
  if (request.headers.get('content-type')?.split(';')[0]?.trim() !== 'application/json') return reply('Use the contact page to send a message.', 415);
  let body: unknown;
  try {
    body = await contactBody(request);
  } catch (error) {
    return error instanceof RequestTooLarge ? reply('This message is too large.', 413) : reply('Invalid form data.', 400);
  }
  const result = serverSchema.safeParse(body);
  if (!result.success) return reply('Check the information you entered and try again.', 400);
  if (!deliveryConfigured()) return reply('The contact form is offline. Please use the email link below.', 503);

  try {
    const limit = await contactRateLimit(request);
    if (!limit.allowed) return reply('Too many messages. Try again later or contact me by email.', 429, { 'Retry-After': String(limit.retryAfter) });
    const { name, email, company, interest, subject, message, submissionId } = result.data;
    const key = createHash('sha256').update(JSON.stringify(result.data)).digest('hex');
    const resend = new Resend(process.env.RESEND_API_KEY);
    const response = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL!,
      to: profile.email,
      replyTo: email,
      subject: `Portfolio inquiry: ${subject}`,
      text: [`Name: ${name}`, `Email: ${email}`, ...(company ? [`Company: ${company}`] : []), `Interest: ${interest}`, '', message].join('\n'),
    }, { idempotencyKey: `contact/${submissionId}/${key}` });
    if (response.error) return reply('Your message could not be sent. Please try again or email me directly.', 502);
    return reply('Your message was sent. Thank you for getting in touch.', 200);
  } catch {
    return reply('The contact service is temporarily unavailable. Please email me directly.', 503);
  }
}
