/* eslint-disable @next/next/no-img-element -- export estático: <img>/<picture> puros */

/**
 * Molduras das screenshots REAIS do app (public/screenshots, capturadas da
 * conta de demonstração). Cada JPG tem versões WebP menores geradas por
 * `scripts/gen-images.mjs` (desktop: -960/-1440; celular: -480/-720): o
 * navegador escolhe pelo `sizes` e o JPG original fica só de fallback.
 * `loading="lazy"` fora da primeira dobra.
 */

/** `/screenshots/x.jpg` → srcset WebP com as larguras geradas. */
function webpSrcSet(src: string): string {
  const base = src.replace(/\.jpg$/, '')
  const widths = base.includes('/mobile-') ? [480, 720] : [960, 1440]
  return widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ')
}

/** Janela de navegador com a URL do app. */
export function BrowserShot({
  src,
  alt,
  priority,
  sizes = '(min-width: 1024px) 640px, 100vw',
  className = '',
}: {
  src: string
  alt: string
  priority?: boolean
  sizes?: string
  className?: string
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border bg-white shadow-xl shadow-slate-900/10 ring-1 ring-black/5 ${className}`}
    >
      <BrowserBar />
      <picture>
        <source type="image/webp" srcSet={webpSrcSet(src)} sizes={sizes} />
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          className="block h-auto w-full"
        />
      </picture>
    </div>
  )
}

function BrowserBar({ className = 'flex' }: { className?: string }) {
  return (
    <div
      className={`${className} h-8 items-center gap-1.5 border-b bg-slate-50 px-3`}
    >
      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
      <span className="ml-3 truncate text-[11px] text-slate-500">
        app.suagrana.com
      </span>
    </div>
  )
}

/**
 * Print do hero: no celular mostra o print do CELULAR numa moldura de
 * telefone (o de desktop fica ilegível em 320–414px); a partir de `sm`, o
 * print de desktop na janela do navegador. Um único <img> com <source
 * media> — o navegador só baixa a versão da tela atual.
 */
export function HeroShot({
  desktopSrc,
  mobileSrc,
  alt,
}: {
  desktopSrc: string
  mobileSrc: string
  alt: string
}) {
  return (
    <div className="mx-auto w-full max-w-[280px] rounded-[2.2rem] bg-slate-900 p-2 shadow-2xl shadow-slate-900/25 sm:max-w-none sm:overflow-hidden sm:rounded-xl sm:border sm:bg-white sm:p-0 sm:shadow-xl sm:shadow-slate-900/10 sm:ring-1 sm:ring-black/5">
      <BrowserBar className="hidden sm:flex" />
      <picture>
        <source
          media="(max-width: 639px)"
          type="image/webp"
          srcSet={webpSrcSet(mobileSrc)}
          sizes="264px"
        />
        <source
          media="(max-width: 639px)"
          srcSet={mobileSrc}
        />
        <source
          type="image/webp"
          srcSet={webpSrcSet(desktopSrc)}
          sizes="(min-width: 1024px) 640px, 100vw"
        />
        <img
          src={desktopSrc}
          alt={alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="block h-auto w-full rounded-[1.7rem] sm:rounded-none"
        />
      </picture>
    </div>
  )
}

/** Moldura de celular (iPhone) pra screenshots mobile. */
export function PhoneShot({
  src,
  alt,
  sizes = '(min-width: 640px) 200px, 30vw',
  className = '',
}: {
  src: string
  alt: string
  sizes?: string
  className?: string
}) {
  return (
    <div
      className={`rounded-[2.2rem] bg-slate-900 p-2 shadow-2xl shadow-slate-900/25 ${className}`}
    >
      <picture>
        <source type="image/webp" srcSet={webpSrcSet(src)} sizes={sizes} />
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full rounded-[1.7rem]"
        />
      </picture>
    </div>
  )
}
