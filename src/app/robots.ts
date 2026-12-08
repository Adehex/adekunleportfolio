import type { MetadataRoute } from 'next';
import { siteOrigin } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', ...(siteOrigin ? { allow: '/', disallow: '/api/' } : { disallow: '/' }) },
    ...(siteOrigin && { sitemap: new URL('/sitemap.xml', siteOrigin).href }),
  };
}
