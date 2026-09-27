'use client'

import Link from 'next/link'
import { Check, Crown, Sparkles, ShieldCheck } from 'lucide-react'

import { SITE } from '@/lib/site'
import { trackLeadCTA } from '@/lib/metaPixel'

/**
 * Modelo: o app é GRÁTIS pra todo mundo (com anúncios). A assinatura é
 * opcional e só REMOVE os anúncios — nenhuma função fica presa atrás dela.
 */
const plans = [
  { id: 'monthly', name: 'Mensal', price: 1990, months: 1, save: 0 },
  { id: 'quarterly', name: 'Trimestral', price: 5390, months: 3, save: 10 },
  {
    id: 'semiannual',
    name: 'Semestral',
    price: 9990,
    months: 6,
    save: 16,
    badge: 'Mais popular',
    badgeIcon: Sparkles,
  },
  {
    id: 'annual',
    name: 'Anual',
    price: 17990,
    months: 12,
    save: 25,
    badge: 'Melhor valor',
    badgeIcon: Crown,
    highlighted: true,
  },
]

const included = [
  'Grade do ano inteiro',
  'Recorrências mensais e anuais',
  'Cartões: à vista e parcelado',
  'Metas com aporte na grade',
  'Contas com saldo real',
  'A receber e estipular gastos',
  'Dashboard do ano',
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
            <span className="text-income">Grátis</span> pra usar tudo.
          </h2>
          <p className="mt-4 text-balance text-lg text-slate-600">
            Todas as funções liberadas, sem cartão. O app se mantém com
            anúncios; se preferir sem eles, a assinatura é opcional.
          </p>
        </div>

        {/* Plano grátis */}
        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border-2 border-income/50 bg-white p-6 shadow-md ring-4 ring-income/10 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold">Grátis</h3>
              <p className="text-sm text-slate-500">Pra sempre, com anúncios</p>
              <p className="mt-3 text-4xl font-extrabold tabular-nums">R$ 0</p>
            </div>
            <Link
              href={SITE.loginUrl}
              onClick={() => trackLeadCTA('pricing_free')}
              className="inline-flex items-center justify-center rounded-lg bg-income px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-emerald-700"
            >
              Criar minha conta grátis
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-y-2 text-sm sm:grid-cols-2">
            {included.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-income" />
                <span className="text-slate-700">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Sem anúncios (opcional) */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-bold">Prefere sem anúncios?</h3>
          <p className="mt-1 text-sm text-slate-600">
            Assine pelo site e navegue sem nenhum anúncio. Mesmas funções do
            grátis.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => {
            const monthlyEquivalent = Math.round(plan.price / plan.months)
            const Badge = plan.badgeIcon
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-xl border bg-white p-6 transition-shadow hover:shadow-lg ${
                  plan.highlighted
                    ? 'border-income/60 shadow-md ring-2 ring-income/20'
                    : ''
                }`}
              >
                {plan.badge && (
                  <div
                    className={`absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${
                      plan.highlighted
                        ? 'bg-income text-white'
                        : 'bg-slate-900 text-white'
                    }`}
                  >
                    {Badge && <Badge className="h-3 w-3" />}
                    {plan.badge}
                  </div>
                )}

                <h4 className="text-lg font-bold">{plan.name}</h4>
                <div className="mt-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold tabular-nums">
                      {formatBRL(monthlyEquivalent)}
                    </span>
                    <span className="text-xs text-slate-500">/mês</span>
                  </div>
                  {plan.months > 1 && (
                    <p className="mt-1 text-xs text-slate-500">
                      {formatBRL(plan.price)} a cada {plan.months} meses
                    </p>
                  )}
                  {plan.save > 0 && (
                    <p className="mt-1 text-xs font-semibold text-income">
                      -{plan.save}% vs mensal
                    </p>
                  )}
                </div>

                <Link
                  href={SITE.loginUrl}
                  onClick={() => trackLeadCTA(`pricing_${plan.id}`)}
                  className={`mt-6 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    plan.highlighted
                      ? 'bg-income text-white hover:bg-emerald-700'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  Tirar os anúncios
                </Link>
              </div>
            )
          })}
        </div>

        <div className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-3 text-left text-sm text-slate-600">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p>
            Assinou e se arrependeu? Você tem <strong>7 dias</strong> pra pedir
            reembolso integral (CDC, Art. 49). Cancele quando quiser, sem
            fidelidade.
          </p>
        </div>
      </div>
    </section>
  )
}
