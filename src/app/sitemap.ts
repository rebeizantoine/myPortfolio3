import type { MetadataRoute } from 'next';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${profile.siteUrl}/` },
    ...projects.map(({ slug }) => ({ url: `${profile.siteUrl}/work/${slug}/` })),
  ];
}
