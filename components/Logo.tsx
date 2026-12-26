import Link from 'next/link'

import { LOGO_VIEWBOX, logoMarkInner } from '@/lib/logo-mark.mjs'
import { SITE } from '@/lib/site'

type LogoSize = 'sm' | 'md' | 'lg' | 'hero'

interface LogoProps {
  size?: LogoSize
  /** Mostrar wordmark "Sua Grana" ao lado do ícone */
  withWordmark?: boolean
  /** Envolver num <Link href="/">. Default true. */
  asLink?: boolean
  className?: string
  /** Classes extras do nome (ex.: esconder em telas muito estreitas). */
  wordmarkClassName?: string
}

const sizeMap: Record<LogoSize, { icon: number; text: string; gap: string }> = {
  sm: { icon: 32, text: 'text-base font-bold', gap: 'gap-2' },
  md: { icon: 44, text: 'text-lg font-bold', gap: 'gap-2.5' },
  lg: { icon: 64, text: 'text-2xl font-extrabold', gap: 'gap-3' },
  hero: { icon: 96, text: 'text-3xl font-extrabold', gap: 'gap-4' },
}

/**
 * Logo reutilizável — SVG inline (sem FOUC/CLS). O desenho (mini planilha
 * que se enche até a moeda) vem de `lib/logo-mark.mjs`, a mesma fonte do
 * favicon e dos ícones.
 *
 * Uso:
 *   <Logo />                       — pequeno, com wordmark, linka pra /
 *   <Logo size="hero" />           — gigante (hero da landing)
 *   <Logo withWordmark={false} />  — só ícone (favicon, footer compacto)
 */
export function Logo({
  size = 'sm',
  withWordmark = true,
  asLink = true,
  wordmarkClassName = '',
  className = '',
}: LogoProps) {
  const s = sizeMap[size]
  const content = (
    <div className={`flex items-center ${s.gap} ${className}`}>
      <LogoIcon size={s.icon} />
      {withWordmark && (
        <span className={`whitespace-nowrap ${s.text} ${wordmarkClassName}`}>
          {SITE.name}
        </span>
      )}
    </div>
  )
  if (!asLink) return content
  return (
    <Link href="/" className="inline-flex items-center" aria-label={`${SITE.name} — início`}>
      {content}
    </Link>
  )
}

function LogoIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${LOGO_VIEWBOX} ${LOGO_VIEWBOX}`}
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: logoMarkInner({ id: `logo-grad-${size}` }) }}
    />
  )
}
