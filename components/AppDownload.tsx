import Link from 'next/link'
import { Bell, Check } from 'lucide-react'

import { SITE } from '@/lib/site'
import { AppStoreBadge } from '@/components/AppStoreBadge'
import { PhoneShot } from '@/components/Screenshot'

/**
 * Seção do app no celular: screenshots reais da visão mensal (mobile) +
 * selo da App Store (aparece sozinho quando publicado).
 */
export function AppDownload() {
  return (
    <section id="app" className="border-b bg-slate-50 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
            No celular
          </p>
          <h2 className="mt-1 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Seu mês na palma da mão
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            No celular a grade vira uma visão do mês: o que entra, o que sai, o
            que falta pagar e suas metas, com o mesmo toque pra confirmar.
          </p>
          <ul className="mt-5 space-y-2">
            <li className="flex items-start gap-2 text-sm text-slate-700">
              <Bell className="mt-0.5 h-4 w-4 shrink-0 text-income" />
              Lembretes no iPhone pra não esquecer nenhuma conta
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-income" />
              Entre com Apple, Google ou e-mail
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-income" />
              Mesma conta na web e no app, tudo sincronizado
            </li>
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <AppStoreBadge height={52} />
            <Link
              href={SITE.signupUrl}
              className="inline-flex min-h-10 items-center px-1 text-sm font-semibold text-emerald-700 hover:underline"
            >
              ou use no navegador →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-3 items-end gap-3 sm:gap-5">
          <PhoneShot
            src="/screenshots/mobile-dashboard.jpg"
            alt="Resumo do ano no celular"
            className="translate-y-6"
          />
          <PhoneShot src="/screenshots/mobile-grade.jpg" alt="Visão do mês no celular" />
          <PhoneShot
            src="/screenshots/mobile-metas.jpg"
            alt="Metas no celular"
            className="translate-y-6"
          />
        </div>
      </div>
    </section>
  )
}
