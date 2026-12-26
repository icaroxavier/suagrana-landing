/**
 * Fonte única do desenho da logo: mini planilha 3×3 que se enche em degraus
 * até uma moeda (o que sobra no mês). Usada pelo componente `Logo` e por
 * `scripts/gen-images.mjs`, que gera favicon, ícones, og.png e os SVGs.
 * Mudou aqui? Rode `node scripts/gen-images.mjs marca`.
 */
const SYMBOL =
  '<rect x="11" y="11" width="12" height="12" rx="3" fill="#ffffff" fill-opacity="0.32"/>' +
  '<rect x="26" y="11" width="12" height="12" rx="3" fill="#ffffff" fill-opacity="0.32"/>' +
  '<circle cx="47" cy="17" r="6" fill="#fde68a"/>' +
  '<rect x="11" y="26" width="12" height="12" rx="3" fill="#ffffff" fill-opacity="0.32"/>' +
  '<rect x="26" y="26" width="12" height="12" rx="3" fill="#ffffff"/>' +
  '<rect x="41" y="26" width="12" height="12" rx="3" fill="#ffffff"/>' +
  '<rect x="11" y="41" width="12" height="12" rx="3" fill="#ffffff"/>' +
  '<rect x="26" y="41" width="12" height="12" rx="3" fill="#ffffff"/>' +
  '<rect x="41" y="41" width="12" height="12" rx="3" fill="#ffffff"/>'

/** Lado do viewBox do desenho. */
export const LOGO_VIEWBOX = 64

/**
 * Conteúdo do <svg> (viewBox 0 0 64 64).
 * @param {{ id?: string, rounded?: boolean }} [opts] `id` do gradiente (único
 *   por documento) e `rounded: false` pra fundo até a borda (apple-touch-icon).
 */
export function logoMarkInner({ id = 'g', rounded = true } = {}) {
  return (
    `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">` +
    '<stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#047857"/>' +
    `</linearGradient></defs><rect width="64" height="64"${rounded ? ' rx="14"' : ''} fill="url(#${id})"/>` +
    SYMBOL
  )
}

/**
 * SVG completo no tamanho pedido.
 * @param {number} [size]
 * @param {{ id?: string, rounded?: boolean }} [opts]
 */
export function logoMarkSvg(size = 64, opts) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">${logoMarkInner(opts)}</svg>`
}
