import type { MetadataRoute } from 'next';
import { pages } from '@/content/navigation';
import { org } from '@/content/organisation';

// Required for `output: "export"` — the sitemap must be generated statically at build time.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: page.href === '/' ? org.url : org.url + page.href,
    changeFrequency: 'yearly',
    priority: page.priority,
  }));
}
