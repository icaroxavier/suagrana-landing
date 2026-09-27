/* eslint-disable @next/next/no-img-element -- export estático: <img> puro */

/**
 * Molduras das screenshots REAIS do app (public/screenshots, capturadas da
 * conta de demonstração com playwright). JPG leve; `loading="lazy"` fora da
 * primeira dobra.
 */

/** Janela de navegador com a URL do app. */
export function BrowserShot({
  src,
  alt,
  priority,
  className = '',
}: {
  src: string
  alt: string
  priority?: boolean
  className?: string
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border bg-white shadow-xl shadow-slate-900/10 ring-1 ring-black/5 ${className}`}
    >
      <div className="flex h-8 items-center gap-1.5 border-b bg-slate-50 px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 truncate text-[11px] text-slate-500">
          app.suagrana.com
        </span>
      </div>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="block h-auto w-full"
      />
    </div>
  )
}

/** Moldura de celular (iPhone) pra screenshots mobile. */
export function PhoneShot({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <div
      className={`rounded-[2.2rem] bg-slate-900 p-2 shadow-2xl shadow-slate-900/25 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-[1.7rem]"
      />
    </div>
  )
}
