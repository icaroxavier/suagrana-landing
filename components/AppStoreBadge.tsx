'use client'

import { useEffect, useState } from 'react'
import { Smartphone } from 'lucide-react'

import { SITE } from '@/lib/site'

type Status = 'loading' | 'live' | 'soon'

/**
 * Consulta a API pública da Apple (iTunes lookup, CORS liberado) pra saber
 * se o app já está publicado na App Store BR. Resultado cacheado no módulo
 * pra várias instâncias na página fazerem 1 request só.
 */
let cached: Promise<{ live: boolean; url: string }> | null = null
function lookup() {
  cached ??= fetch(
    `https://itunes.apple.com/lookup?id=${SITE.appStoreId}&country=br`
  )
    .then((r) => r.json())
    .then((j: { resultCount?: number; results?: { trackViewUrl?: string }[] }) => ({
      live: (j.resultCount ?? 0) > 0,
      url: j.results?.[0]?.trackViewUrl ?? SITE.appStoreUrl,
    }))
    .catch(() => ({ live: false, url: SITE.appStoreUrl }))
  return cached
}

/** true/false quando souber; null enquanto consulta. */
export function useAppStoreLive(): { status: Status; url: string } {
  const [state, setState] = useState<{ status: Status; url: string }>({
    status: 'loading',
    url: SITE.appStoreUrl,
  })
  useEffect(() => {
    let alive = true
    lookup().then((r) => {
      if (alive) setState({ status: r.live ? 'live' : 'soon', url: r.url })
    })
    return () => {
      alive = false
    }
  }, [])
  return state
}

/**
 * Selo oficial "Baixar na App Store" (arte da Apple, sem modificação) quando
 * o app está publicado; senão, um aviso discreto "Em breve no iPhone".
 */
export function AppStoreBadge({
  className = '',
  height = 48,
}: {
  className?: string
  height?: number
}) {
  const { status, url } = useAppStoreLive()

  if (status === 'loading') {
    // Reserva o espaço pra não "pular" o layout.
    return <span className={className} style={{ height, display: 'inline-block' }} />
  }

  if (status === 'live') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Baixar o Sua Grana na App Store"
        className={`inline-block transition-opacity hover:opacity-85 ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE.appStoreBadgeUrl}
          alt="Baixar na App Store"
          style={{ height }}
          className="w-auto"
        />
      </a>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-600 ${className}`}
      style={{ height }}
    >
      <Smartphone className="h-4 w-4" />
      Em breve na App Store
    </span>
  )
}

/** Frase curta que acompanha o status (FAQ, textos). */
export function IphoneAvailability() {
  const { status } = useAppStoreLive()
  if (status === 'live') return <>tem app para iPhone na App Store</>
  return <>o app para iPhone está chegando à App Store</>
}
