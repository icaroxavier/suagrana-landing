/**
 * Consentimento de cookies da landing (LGPD + Guia de cookies da ANPD).
 *
 * Categorias:
 *   - necessários: sempre ligados (só a própria escolha, em localStorage)
 *   - análise: Vercel Analytics + Speed Insights — opt-in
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

export function writeConsent(choice: { analytics: boolean }): void {
  if (typeof window === 'undefined') return
  const c: Consent = {
    necessary: true,
    analytics: choice.analytics,
    version: CONSENT_VERSION,
    decided_at: new Date().toISOString(),
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(c))
  } catch {
    /* navegação privada sem storage: vale só pra esta visita */
  }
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
 * O banner já teve uma categoria de anúncios, que não existe mais. Tira esse
 * campo da escolha salva e apaga os cookies que ela deixou (duram 90 dias: dá
 * pra remover esta função a partir de abril/2027). A escolha de análise fica.
 */
export function dropAdConsent(): void {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const saved = JSON.parse(raw) as Record<string, unknown>
    if (!('marketing' in saved)) return
    delete saved.marketing
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
    const root = window.location.hostname.split('.').slice(-2).join('.')
    for (const name of ['_fbp', '_fbc']) {
      const expired = `${name}=; Max-Age=0; path=/`
      document.cookie = expired
      document.cookie = `${expired}; domain=.${root}`
    }
  } catch {
    /* sem storage: nada salvo pra limpar */
  }
}
