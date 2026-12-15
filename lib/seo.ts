import type { Metadata } from 'next'

import { SITE } from '@/lib/site'

/** Imagem de compartilhamento padrão (gerada por scripts/gen-images.mjs). */
export const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: `${SITE.name}: veja os 12 meses do seu ano em uma tela`,
}

/**
 * Metadados de uma página interna: título, descrição, URL canônica (com a
 * barra final, igual ao que o site serve) e og:/twitter: próprios — sem
 * isso as páginas herdam o og:title da home.
 */
export function pageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const fullTitle = `${title} · ${SITE.name}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: SITE.locale,
      url: path,
      siteName: SITE.name,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  }
}
