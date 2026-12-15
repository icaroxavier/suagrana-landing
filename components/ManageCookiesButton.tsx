'use client'

import { openCookiePreferences } from '@/lib/consent'

/** Reabre o banner de cookies pra rever/revogar a escolha (LGPD Art. 8º §5º). */
export function ManageCookiesButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className={className}
    >
      Gerenciar cookies
    </button>
  )
}
