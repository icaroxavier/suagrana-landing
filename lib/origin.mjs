// Repassa pro app a rede e a campanha do link com que a pessoa chegou aqui.
// Sem isto, todo cadastro vindo do site aparece como "site" no painel.
// Nada é guardado no navegador e nenhum identificador de clique (fbclid,
// ttclid, gclid) segue adiante: só a rede e o nome da campanha.
// Mesmas regras de `src/lib/entryOrigin.ts` do app.

const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
const REFERRERS = [
  [/(^|\.)instagram\.com$/, 'instagram'],
  [/(^|\.)(facebook\.com|fb\.me)$/, 'facebook'],
  [/(^|\.)tiktok\.com$/, 'tiktok'],
  [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'],
  [/(^|\.)google\.[a-z.]+$/, 'google'],
  [/(^|\.)bing\.com$/, 'bing'],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, 'whatsapp'],
]

/**
 * Origem desta visita. {} = sem pista (o app registra como "site").
 * @param {string} search
 * @param {string} referrer
 * @returns {Record<string, string>}
 */
export function visitParams(search, referrer) {
  const q = new URLSearchParams(search)
  const click = q.get('ttclid') ? 'tiktok' : q.get('gclid') ? 'google' : ''
  /** @type {Record<string, string>} */
  const out = {}
  for (const k of UTM) {
    const v = (q.get(k) ?? '').trim().slice(0, 60)
    if (v && !v.includes('@')) out[k] = v
  }
  if (out.utm_source) return out
  const source = click || (q.get('fbclid') ? 'meta' : '')
  if (source)
    return {
      ...out,
      utm_source: source,
      ...(click && !out.utm_medium ? { utm_medium: 'ads' } : {}),
    }
  let host = ''
  try {
    host = new URL(referrer).hostname
  } catch {
    /* sem site anterior */
  }
  const known = REFERRERS.find(([re]) => /** @type {RegExp} */ (re).test(host))
  return known ? { utm_source: String(known[1]) } : {}
}

/**
 * Link do app com a origem. Outros links voltam iguais.
 * @param {string} href
 * @param {string} appUrl
 * @param {Record<string, string>} params
 */
export function withOrigin(href, appUrl, params) {
  let url
  try {
    url = new URL(href)
  } catch {
    return href
  }
  if (url.origin !== new URL(appUrl).origin) return href
  for (const [k, v] of Object.entries(params))
    if (!url.searchParams.has(k)) url.searchParams.set(k, v)
  return url.toString()
}
