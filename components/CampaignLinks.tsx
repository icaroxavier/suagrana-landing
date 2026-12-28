'use client'

import { useEffect } from 'react'

import { visitParams, withOrigin } from '@/lib/origin.mjs'
import { SITE } from '@/lib/site'

// Só na memória: vale enquanto a pessoa navega pelo site.
let params: Record<string, string> | null = null

/**
 * Põe a rede e a campanha desta visita nos links pro app, na hora do clique
 * (antes de o navegador abrir: toque, botão do meio e teclado).
 */
export function CampaignLinks() {
  useEffect(() => {
    params ??= visitParams(window.location.search, document.referrer)
    const tag = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.('a')
      if (a && params) {
        const next = withOrigin(a.href, SITE.appUrl, params)
        if (next !== a.href) a.href = next
      }
    }
    const events = ['pointerdown', 'click', 'contextmenu'] as const
    for (const e of events) document.addEventListener(e, tag, true)
    return () => {
      for (const e of events) document.removeEventListener(e, tag, true)
    }
  }, [])
  return null
}
