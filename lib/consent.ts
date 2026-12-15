/**
 * Consentimento de cookies da landing (LGPD + Guia de cookies da ANPD).
 *
 * Categorias:
 *   - necessários: sempre ligados (só a própria escolha, em localStorage)
 *   - análise: Vercel Analytics + Speed Insights — opt-in
 *   - marketing: Meta Pixel (_fbp/_fbc) — opt-in
 *
 * Mesma regra da Política de Cookies do app: nada opcional carrega antes
 * da escolha. A escolha pode ser revista a qualquer momento em "Gerenciar
 * cookies" no rodapé (`openCookiePreferences`).
 */

const STORAGE_KEY = 'suagrana-landing-consent'
/** Subir a versão força o banner a aparecer de novo pra todo mundo. */
const CONSENT_VERSION = '2026-12-15'

export const CONSENT_CHANGED = 'suagrana:consent:changed'
const OPEN_EVENT = 'suagrana:consent:open'

export interface Consent {
  necessary: true
  analytics: boolean
  marketing: boolean
  version: string
  decided_at: string
}

export function readConsent(): Consent | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Consent>
    // Escolha antiga (sem a categoria "análise") → pergunta de novo.
    if (parsed.version !== CONSENT_VERSION) return null
    return parsed as Consent
  } catch {
    return null
  }
}

export function writeConsent(choice: {
  analytics: boolean
  marketing: boolean
}): void {
  if (typeof window === 'undefined') return
  const c: Consent = {
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    version: CONSENT_VERSION,
    decided_at: new Date().toISOString(),
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(c))
  } catch {
    /* navegação privada sem storage: vale só pra esta visita */
  }
  if (!c.marketing) clearMarketingCookies()
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED, { detail: c }))
}

/** Reabre o banner (link "Gerenciar cookies" do rodapé). */
export function openCookiePreferences(): void {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT))
}

export function onOpenCookiePreferences(fn: () => void): () => void {
  window.addEventListener(OPEN_EVENT, fn)
  return () => window.removeEventListener(OPEN_EVENT, fn)
}

/**
 * Expira os cookies do Meta Pixel (`_fbp`, `_fbc`) ao recusar marketing —
 * inclusive os que sobraram de uma visita anterior. O Pixel grava no
 * domínio-raiz (`.suagrana.com`), então apaga em todas as variações.
 */
export function clearMarketingCookies(): void {
  if (typeof document === 'undefined') return
  const host = window.location.hostname
  const parts = host.split('.')
  const domains = ['', host, `.${host}`]
  for (let i = 1; i < parts.length - 1; i++) {
    domains.push(`.${parts.slice(i).join('.')}`)
  }
  for (const name of ['_fbp', '_fbc']) {
    for (const d of domains) {
      document.cookie =
        `${name}=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/` +
        (d ? `; domain=${d}` : '')
    }
  }
}
