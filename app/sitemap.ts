import type { MetadataRoute } from 'next'

import { SITE } from '@/lib/site'

// Necessário com `output: 'export'` — força geração em build time.
export const dynamic = 'force-static'

/**
 * URLs com barra final: é o formato que o site serve (`trailingSlash: true`);
 * sem ela cada URL do sitemap seria um redirecionamento.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const legal = ['privacidade', 'termos', 'cookies'] as const
  return [
    {
      url: `${SITE.url}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...legal.map((path) => ({
      url: `${SITE.url}/${path}/`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ]
}
