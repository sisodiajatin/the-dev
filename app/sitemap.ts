import type { MetadataRoute } from 'next'
import { projects } from '@/content/projects'
import { site } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...projects.map(({ slug }) => ({ url: `${site.url}/work/${slug}` }))]
}
