'use client'

import Link from 'next/link'
import { Check, Crown, ShieldCheck } from 'lucide-react'

import { SITE } from '@/lib/site'
import { trackLeadCTA } from '@/lib/metaPixel'

/**
 * Um plano só, com tudo incluído e sem anúncios. Muda a frequência do
 * pagamento. Os valores são os mesmos do app (`PLAN_PRICES` no repo grana).
 */
const plans = [
  { id: 'annual', name: 'Anual', price: 39990, months: 12, save: 33 },
  { id: 'monthly', name: 'Mensal', price: 4990, months: 1, save: 0 },
]

const included = [
  'Grade do ano inteiro',
  'Recorrências semanais, mensais e anuais',
  'Cartões: à vista e parcelado',
  'Metas com aporte na grade',
  'Contas com saldo real',
  'A receber e estipular gastos',
  'Salário CLT, aluguel e financiamento',
  'Anotar gastos e espaços separados',
  'Resumo do ano',
  'Web e app para iPhone',
]

function formatBRL(cents: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(cents / 100)
}

export function Pricing() {
  return (
    <section id="planos" className="border-b py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Um plano só. <span className="text-income">Tudo incluído.</span>
          </h2>
          <p className="mt-4 text-balance text-lg text-slate-600">
            Todas as funções, sem anúncios. São 7 dias grátis, e você escolhe se
            paga por ano ou por mês.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
          {plans.map((plan) => {
            const annual = plan.months > 1
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border bg-white p-6 sm:p-8 ${
                  annual ? 'border-income/60 shadow-md ring-2 ring-income/20' : ''
                }`}
              >
                {annual && (
                  <div className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-emerald-700 px-3 py-1 text-xs font-bold text-white">
                    <Crown className="h-3 w-3" />
                    Economize {plan.save}%
                  </div>
                )}
                <h3 className="text-lg font-bold">{plan.name}</h3>
                <p className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tabular-nums">
                    {formatBRL(plan.price)}
                  </span>
                  <span className="text-sm text-slate-500">
                    {annual ? 'por ano' : 'por mês'}
                  </span>
                </p>
                <p className="mb-6 mt-1 text-sm text-slate-500">
                  {annual
                    ? `Cerca de ${formatBRL(Math.round(plan.price / plan.months))} por mês`
                    : 'Cobrado todo mês'}
                </p>
                <Link
                  href={SITE.signupUrl}
                  onClick={() => trackLeadCTA(`pricing_${plan.id}`)}
                  className={`mt-auto inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2.5 text-base font-semibold text-white transition-colors ${
                    annual
                      ? 'bg-income hover:bg-emerald-700'
                      : 'bg-slate-900 hover:bg-slate-800'
                  }`}
                >
                  Testar 7 dias grátis
                </Link>
              </div>
            )
          })}
        </div>

        <p className="mt-6 text-center text-sm text-slate-600">
          Você cadastra uma forma de pagamento e só é cobrado quando o teste
          termina. Se cancelar antes, não paga nada.
        </p>

        <ul className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-y-2 text-sm sm:grid-cols-2">
          {included.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-income" />
              <span className="text-slate-700">{b}</span>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-3 text-left text-sm text-slate-600">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p>
            Assinou e se arrependeu? Você tem <strong>7 dias</strong> pra pedir
            reembolso integral (CDC, Art. 49). Cancele quando quiser, sem
            fidelidade. Quem assina pela App Store pede o reembolso à Apple.
          </p>
        </div>
      </div>
    </section>
  )
}
