import { defineSitemapEventHandler } from '#imports'
import type { SitemapUrlInput } from '#sitemap/types'

export default defineSitemapEventHandler(() => {
  return Array.from({ length: 15 }, (_, index) => {
    return {
      loc: `/new-page-${index}`
    };
  }) satisfies SitemapUrlInput[]
})
