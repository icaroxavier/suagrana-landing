'use client'

import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import { CONSENT_CHANGED, readConsent } from '@/lib/consent'

/**
 * Vercel Analytics + Speed Insights só depois do consentimento de "Análise"
 * (o script nem é carregado antes). Revogar no "Gerenciar cookies" desmonta
 * os componentes; o que já foi carregado nesta aba some no próximo acesso.
 */
export function ConsentedAnalytics() {
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    const sync = () => setAllowed(readConsent()?.analytics === true)
    sync()
    window.addEventListener(CONSENT_CHANGED, sync)
    return () => window.removeEventListener(CONSENT_CHANGED, sync)
  }, [])

  if (!allowed) return null
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  )
}
