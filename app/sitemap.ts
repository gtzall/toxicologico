import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

const paths = ['', '/sobre', '/servicos', '/substancias', '/precos', '/duvidas', '/contato', '/privacidade', '/termos']

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : p === '/privacidade' || p === '/termos' ? 0.3 : 0.8,
  }))
}
