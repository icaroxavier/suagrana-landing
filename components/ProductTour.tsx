import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

import { SITE } from '@/lib/site'
import { BrowserShot } from '@/components/Screenshot'

/**
 * Tour com telas REAIS do app com dados fictícios (geradas no repo do app:
 * `scripts/gen-ipad-screenshots.mjs --landing`). Cada bloco: texto + benefícios de um lado, tela do outro
 * (alternando lado).
 */
const blocks = [
  {
    kicker: 'Grade ano × mês',
    title: 'O ano inteiro de uma vez',
    body: 'Janeiro a dezembro na mesma tela, com entradas, saídas e metas por categoria. Clique na célula pra marcar como pago; a cor mostra o que está atrasado, vence hoje ou vence na semana.',
    bullets: [
      'Sobra de cada mês e do ano calculada sozinha',
      '"Falta pagar" e "Falta receber" sempre à vista',
      'Recorrências cadastradas uma vez aparecem o ano todo',
    ],
    src: '/screenshots/desktop-grade-tabela.jpg',
    alt: 'Tabela da grade anual com categorias e meses coloridos por vencimento',
  },
  {
    kicker: 'Cartões',
    title: 'A fatura se monta sozinha',
    body: 'Lance a compra à vista ou parcelada e ela cai na fatura certa pela data de fechamento. Cada cartão tem sua tela com a fatura mês a mês e o limite usado.',
    bullets: [
      'Parcelas distribuídas nas próximas faturas',
      'Fechamento e vencimento de cada cartão',
      'Pagou a fatura? Um clique e está confirmado',
    ],
    src: '/screenshots/desktop-cartao.jpg',
    alt: 'Tela de um cartão com fatura do mês e compras parceladas',
  },
  {
    kicker: 'Metas',
    title: 'Guarde com plano, não com sobra',
    body: 'Defina o valor-alvo e o aporte mensal. A meta aparece na grade como compromisso do mês, e o app mostra quanto já guardou e quando você chega lá.',
    bullets: [
      'Aporte planejado entra na sobra do mês',
      'Confirme o aporte direto pela grade',
      'Previsão de quando a meta é atingida',
    ],
    src: '/screenshots/desktop-metas.jpg',
    alt: 'Tela de metas com progresso e previsão de conclusão',
  },
  {
    kicker: 'Resumo',
    title: 'O resumo do seu ano',
    body: 'Sobra do ano, taxa de poupança, média mensal e para onde foi o dinheiro, por tipo de gasto. Dá pra somar estimativas de gastos variáveis na projeção.',
    bullets: [
      'Entradas × saídas mês a mês',
      'Gastos por tipo (mercado, transporte, casa…)',
      'Sobra projetada com os seus estipulados',
    ],
    src: '/screenshots/desktop-dashboard.jpg',
    alt: 'Resumo com os números do ano e gráficos de entradas e saídas',
  },
]

const extras = [
  {
    title: 'Contas',
    body: 'Saldo real de cada conta, só com o que já foi pago ou recebido.',
    src: '/screenshots/desktop-contas.jpg',
  },
  {
    title: 'A receber',
    body: 'Quem te deve, parcelas e recebimentos, inclusive parciais.',
    src: '/screenshots/desktop-a-receber.jpg',
  },
  {
    title: 'Estipular gastos',
    body: 'Mínimo, média e máximo dos gastos que variam todo mês.',
    src: '/screenshots/desktop-estipular.jpg',
  },
]

export function ProductTour() {
  return (
    <section id="tour" className="border-b py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Veja por dentro
          </h2>
          <p className="mt-4 text-balance text-lg text-slate-600">
            Telas reais do app, com dados de exemplo.
          </p>
        </div>

        <div className="mt-14 space-y-20">
          {blocks.map((b, i) => (
            <div
              key={b.kicker}
              className={`grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                  {b.kicker}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                  {b.title}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">{b.body}</p>
                <ul className="mt-4 space-y-2">
                  {b.bullets.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-income" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <BrowserShot src={b.src} alt={b.alt} />
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {extras.map((e) => (
            <div key={e.title}>
              <BrowserShot src={e.src} alt={`Tela ${e.title} do Sua Grana`} />
              <h3 className="mt-4 font-semibold text-slate-900">{e.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{e.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href={SITE.signupUrl}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-income px-6 py-3 text-base font-semibold text-white shadow-md transition-all hover:bg-emerald-700 hover:shadow-lg"
          >
            Testar 7 dias grátis
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-3 text-xs text-slate-500">
            Tudo incluído. Sem fidelidade.
          </p>
        </div>
      </div>
    </section>
  )
}
