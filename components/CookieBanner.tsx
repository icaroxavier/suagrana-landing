'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Cookie } from 'lucide-react'

import {
  clearMarketingCookies,
  onOpenCookiePreferences,
  readConsent,
  writeConsent,
} from '@/lib/consent'

/**
 * Banner de cookies da landing — mesmo modelo do banner do app (Guia de
 * cookies da ANPD, out/2022):
 *
 *  1. Três botões com o MESMO peso visual: "Apenas necessários",
 *     "Personalizar"/"Salvar preferências" e "Aceitar todos".
 *  2. Granular: Análise e Marketing com escolha separada, desligados por
 *     padrão. Necessários sempre ligados.
 *  3. Nada opcional carrega antes da escolha (ver ConsentedAnalytics e
 *     MetaPixel). Reabre pelo "Gerenciar cookies" do rodapé.
 *
 * Compacto no celular: as categorias só aparecem em "Personalizar".
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false)
  const [custom, setCustom] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    const current = readConsent()
    if (!current) {
      // A escolha só existe no localStorage: o HTML estático sai sem banner e
      // ele abre depois da hidratação. Ler antes daria erro de hidratação.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpen(true)
    } else {
      setAnalytics(current.analytics)
      setMarketing(current.marketing)
      // Cookie do Pixel que sobrou de outra visita/versão, sem permissão.
      if (!current.marketing) clearMarketingCookies()
    }
    return onOpenCookiePreferences(() => {
      const c = readConsent()
      setAnalytics(c?.analytics ?? false)
      setMarketing(c?.marketing ?? false)
      setCustom(true)
      setOpen(true)
    })
  }, [])

  function commit(choice: { analytics: boolean; marketing: boolean }) {
    writeConsent(choice)
    setAnalytics(choice.analytics)
    setMarketing(choice.marketing)
    setCustom(false)
    setOpen(false)
  }

  if (!open) return null

  const btn =
    'min-h-10 rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs leading-tight sm:text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600'

  return (
    <div
      role="dialog"
      aria-label="Preferências de cookies"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-lg rounded-xl border bg-white p-4 shadow-2xl shadow-emerald-900/10 sm:inset-x-auto sm:bottom-4 sm:right-4"
    >
      <div className="flex items-start gap-3">
        <Cookie
          className="mt-0.5 hidden h-5 w-5 shrink-0 text-emerald-600 sm:block"
          aria-hidden
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900">Sobre cookies</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Usamos o <strong>necessário</strong> pro site funcionar. Medição de
            uso (<strong>análise</strong>) e de anúncios (
            <strong>marketing</strong>, Meta Pixel) só com a sua permissão.{' '}
            <Link
              href="/cookies/"
              className="font-medium text-emerald-700 underline underline-offset-2"
            >
              Política de Cookies
            </Link>
            .
          </p>

          {custom && (
            <fieldset className="mt-3 space-y-2 rounded-md border bg-slate-50 p-2.5">
              <legend className="sr-only">Categorias de cookies</legend>
              <Row
                label="Necessários"
                hint="Guardam esta escolha. Sempre ativos."
                checked
                disabled
              />
              <Row
                label="Análise"
                hint="Vercel Analytics e Speed Insights: visitas e desempenho, de forma agregada."
                checked={analytics}
                onChange={setAnalytics}
              />
              <Row
                label="Marketing"
                hint="Meta Pixel (Facebook/Instagram): mede o resultado dos nossos anúncios."
                checked={marketing}
                onChange={setMarketing}
              />
            </fieldset>
          )}
        </div>
      </div>

      {/* Mesmo peso visual nos três (sem botão "puxando" o aceite). */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        <button
          type="button"
          className={btn}
          onClick={() => commit({ analytics: false, marketing: false })}
        >
          Apenas necessários
        </button>
        {custom ? (
          <button
            type="button"
            className={btn}
            onClick={() => commit({ analytics, marketing })}
          >
            Salvar preferências
          </button>
        ) : (
          <button
            type="button"
            className={btn}
            onClick={() => setCustom(true)}
          >
            Personalizar
          </button>
        )}
        <button
          type="button"
          className={btn}
          onClick={() => commit({ analytics: true, marketing: true })}
        >
          Aceitar todos
        </button>
      </div>
    </div>
  )
}

function Row({
  label,
  hint,
  checked,
  onChange,
  disabled = false,
}: {
  label: string
  hint: string
  checked: boolean
  onChange?: (v: boolean) => void
  disabled?: boolean
}) {
  return (
    <label
      className={`flex min-h-10 items-start gap-2.5 text-xs ${disabled ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
      />
      <span className="min-w-0">
        <span className="block font-medium text-slate-900">{label}</span>
        <span className="block text-[11px] leading-snug text-slate-500">
          {hint}
        </span>
      </span>
    </label>
  )
}
