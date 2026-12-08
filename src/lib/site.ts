import type { Metadata } from 'next';
import { profile } from '@/data/profile';

function productionOrigin() {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') return undefined;
  const configured = process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  if (!configured) return undefined;
  try {
    const url = new URL(configured);
    return url.protocol === 'https:' ? url.origin : undefined;
  } catch {
    return undefined;
  }
}

export const siteOrigin = productionOrigin();
export const siteDescription = 'Mechanical engineering, software development and graphic design by Adekunle Akinyosoye in Lagos, Nigeria.';

export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = siteOrigin && new URL(path, siteOrigin).href;
  return {
    title,
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: {
      title: `${title} | ${profile.name}`,
      description,
      type: 'website',
      siteName: 'ADEKUNLE.',
      ...(url && { url }),
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: profile.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: '/twitter-image', alt: profile.name }] },
  };
}
