import type { Metadata, Viewport } from 'next'
import { SupportButton } from '@/components/SupportButton'
import { MetaPixel } from '@/components/MetaPixel'
import { CookieBanner } from '@/components/CookieBanner'
import { ConsentedAnalytics } from '@/components/ConsentedAnalytics'
import { SITE } from '@/lib/site'
import { OG_IMAGE } from '@/lib/seo'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.shortDescription,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  generator: 'Next.js',
  keywords: [
    'finanças pessoais',
    'controle de gastos',
    'planilha de gastos',
    'orçamento mensal',
    'orçamento anual',
    'gastos cartão',
    'parcelamento',
    'recorrências',
    'fluxo de caixa pessoal',
    'app de finanças',
    'controle financeiro',
    'projeção financeira',
    'SaaS finanças',
    'Brasil',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: '/',
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.shortDescription,
    siteName: SITE.name,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.shortDescription,
    images: ['/og.png'],
  },
  // favicon.ico vem de app/favicon.ico (convenção do Next). O iOS não usa
  // SVG como ícone da tela inicial: apple-touch-icon é PNG 180×180.
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  // Verificação de domínio Meta Business — destrava Aggregated Event
  // Measurement (iOS 14+ ATT). Token gerado em Business Settings → Domínios.
  other: {
    'facebook-domain-verification': 'aw2zqc6svnv93g4url9t1jdcigrtwq',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <SupportButton />
        <MetaPixel />
        <CookieBanner />
        {/* Vercel Analytics/Speed Insights só depois do consentimento
            de "Análise" no banner (mesma regra da Política de Cookies). */}
        <ConsentedAnalytics />
        {/* JSON-LD: structured data pra Google entender o produto e mostrar
            rich results (preço, descrição, etc) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: SITE.name,
              applicationCategory: 'FinanceApplication',
              operatingSystem: 'Web, iOS',
              description: SITE.longDescription,
              // Um plano só, mensal ou anual. Sem aggregateRating: só entra quando
              // houver avaliações reais (ex.: da App Store) — nota inventada
              // é penalizada pelo Google.
              offers: [
                {
                  '@type': 'Offer',
                  name: 'Mensal',
                  price: '19.90',
                  priceCurrency: 'BRL',
                },
                {
                  '@type': 'Offer',
                  name: 'Anual',
                  price: '179.90',
                  priceCurrency: 'BRL',
                },
              ],
            }),
          }}
        />
      </body>
    </html>
  )
}
