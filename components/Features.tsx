import {
  Calendar,
  Repeat,
  CreditCard,
  BarChart3,
  Bell,
  Target,
  Users,
  Wallet,
  Calculator,
  Tags,
} from 'lucide-react'

const features = [
  {
    icon: Calendar,
    title: 'Grade ano × mês',
    desc: 'Janeiro a dezembro numa tela só. Projete agora e confirme o valor real quando pagar ou receber.',
  },
  {
    icon: Repeat,
    title: 'Recorrências',
    desc: 'Aluguel, salário, assinaturas, IPVA: cadastre uma vez, mensal ou anual, com início e fim.',
  },
  {
    icon: CreditCard,
    title: 'Cartões e faturas',
    desc: 'Compras à vista ou parceladas caem na fatura certa pela data de fechamento. Fatura calculada sozinha.',
  },
  {
    icon: Target,
    title: 'Metas na grade',
    desc: 'Valor-alvo + aporte mensal. O aporte aparece na grade e entra na sobra; veja quando você chega lá.',
  },
  {
    icon: Wallet,
    title: 'Contas',
    desc: 'Saldo real de cada conta, só com o que já foi pago ou recebido. Ajuste o saldo quando precisar.',
  },
  {
    icon: Users,
    title: 'A receber',
    desc: 'Quem te deve, em quantas parcelas, e o que já entrou, inclusive recebimentos parciais.',
  },
  {
    icon: Calculator,
    title: 'Estipular gastos',
    desc: 'Mínimo, média e máximo de mercado, combustível e outros gastos que variam. Pode entrar na projeção.',
  },
  {
    icon: BarChart3,
    title: 'Dashboard do ano',
    desc: 'Sobra do ano, taxa de poupança, média mensal e gastos por tipo, com seletor de ano.',
  },
  {
    icon: Bell,
    title: 'Alertas e lembretes',
    desc: 'Cores de atrasado, vence hoje e vence na semana. No iPhone, lembretes pra não esquecer as contas.',
  },
  {
    icon: Tags,
    title: 'Tipos de gasto',
    desc: 'Marque lançamentos como Mercado, Transporte, Casa… (quantos quiser) e veja pra onde vai o dinheiro.',
  },
]

export function Features() {
  return (
    <section id="features" className="border-b py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Tudo que sua planilha tem.{' '}
            <span className="text-income">E muito mais.</span>
          </h2>
          <p className="mt-4 text-balance text-lg text-slate-600">
            Pensado a partir de planilhas reais de controle anual. E tudo
            isso num plano só.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div
                key={f.title}
                className="rounded-xl border bg-white p-6 transition-shadow hover:shadow-md"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
