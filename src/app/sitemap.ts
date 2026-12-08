import type { MetadataRoute } from 'next';
import { disciplines } from '@/data/profile';
import { projects } from '@/data/projects';
import { siteOrigin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return ['/', '/about', ...disciplines.map(({ href }) => href), '/projects', '/experience', '/contact', '/privacy', ...projects.map(({ slug }) => `/projects/${slug}`)]
    .map((path) => ({ url: new URL(path, siteOrigin).href }));
}
