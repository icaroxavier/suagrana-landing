'use client'

import Link from 'next/link'
import { ArrowRight, ShieldCheck, Clock } from 'lucide-react'

import { SITE } from '@/lib/site'
import { trackLeadCTA } from '@/lib/metaPixel'
import { AppStoreBadge } from '@/components/AppStoreBadge'

/**
 * CTA final — urgência sutil (não falsa) baseada no calendário real do user:
 * o ano tem 12 meses e cada mês que passa sem planejar é mês perdido.
 */
export function FinalCTA() {
  return (
    <section className="border-b bg-gradient-to-b from-white to-emerald-50/40 py-24">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700">
          <Clock className="h-4 w-4" />
          Cada mês sem planejar é R$ a menos no fim do ano
        </div>

        <h2 className="mt-6 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">
          Comece hoje.{' '}
          <span className="text-income">Veja dezembro em 5 minutos.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-balance text-lg leading-relaxed text-slate-600">
          Cadastre suas recorrências e o app monta o ano inteiro pra você. Sem
          planilha e sem fórmula.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={SITE.loginUrl}
            onClick={() => trackLeadCTA('final_cta')}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-income px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-emerald-200/50 transition-all hover:bg-emerald-700 hover:shadow-xl"
          >
            Testar por 7 dias
            <ArrowRight className="h-5 w-5" />
          </Link>
          <AppStoreBadge height={56} />
        </div>

        <ul className="mx-auto mt-6 flex max-w-xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-600">
          <li className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            7 dias de teste
          </li>
          <li className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Cancele quando quiser
          </li>
          <li className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Web e iPhone
          </li>
        </ul>

        <p className="mt-4 text-xs text-slate-500">
          Você cadastra o cartão pra começar e só paga depois do teste:{' '}
          <strong className="text-slate-700">R$ 19,90/mês</strong> ou{' '}
          <strong className="text-slate-700">R$ 179,90/ano</strong>. Cancelou
          antes do fim do teste, não paga.
        </p>
      </div>
    </section>
  )
}
