'use client'

import Link from 'next/link'
import { ArrowRight, ShieldCheck, Smartphone, Lock } from 'lucide-react'

import { SITE } from '@/lib/site'
import { trackLeadCTA } from '@/lib/metaPixel'
import { AppStoreBadge } from '@/components/AppStoreBadge'
import { HeroShot } from '@/components/Screenshot'

/**
 * Hero da landing:
 *   1. Pergunta-gatilho (hook) em vez de feature
 *   2. Promessa específica
 *   3. CTA "testar por 7 dias" + selo da App Store (aparece sozinho quando
 *      o app estiver publicado — ver AppStoreBadge)
 *   4. Selos de prova (teste de 7 dias, web + iPhone, LGPD)
 *   5. Screenshot REAL da grade (conta de demonstração)
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b bg-gradient-to-b from-emerald-50/60 via-white to-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* ───── Texto ───── */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
              7 dias de teste · Web e iPhone
            </div>

            <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Você sabe quanto vai{' '}
              <span className="text-income">sobrar em dezembro</span>?
            </h1>

            <p className="max-w-xl text-balance text-lg leading-relaxed text-slate-600">
              O Sua Grana monta os 12 meses do seu ano em uma tela só: quanto
              entra, quanto sai e{' '}
              <strong className="text-slate-900">o que sobra no fim</strong>.
              Cartões, metas e contas no mesmo lugar. Sem planilha, sem
              fórmula, sem surpresa.
            </p>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Link
                href={SITE.signupUrl}
                onClick={() => trackLeadCTA('hero')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-income px-6 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-emerald-700 hover:shadow-lg"
              >
                Testar 7 dias grátis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <AppStoreBadge height={50} />
            </div>

            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-600">
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                7 dias sem pagar, cancele quando quiser
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Smartphone className="h-4 w-4 text-emerald-600" />
                No navegador e no iPhone
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-emerald-600" />
                LGPD + criptografia
              </li>
            </ul>
          </div>

          {/* ───── Screenshot real da grade ───── */}
          <HeroShot
            desktopSrc="/screenshots/desktop-grade.jpg"
            mobileSrc="/screenshots/mobile-grade.jpg"
            alt="Grade do Sua Grana: entradas, saídas e sobra de janeiro a dezembro numa tela só"
          />
        </div>
      </div>
    </section>
  )
}
