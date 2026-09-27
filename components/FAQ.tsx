import type { ReactNode } from 'react'

import { IphoneAvailability } from '@/components/AppStoreBadge'

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: 'É grátis mesmo?',
    a: 'Sim. Todas as funções ficam liberadas sem pagar nada e sem cadastrar cartão. O app se mantém com anúncios. Se preferir usar sem anúncios, existe uma assinatura opcional a partir de R$ 14,99/mês no plano anual, e ela não libera nada a mais: só tira os anúncios.',
  },
  {
    q: 'E se eu assinar e me arrepender?',
    a: 'Você tem 7 dias pra pedir reembolso integral, sem precisar justificar (CDC, Art. 49). Depois disso, dá pra cancelar a qualquer momento em Meu perfil → Gerenciar, e você continua sem anúncios até o fim do período já pago.',
  },
  {
    q: 'Qual a diferença pro Mobills / Organizze?',
    a: 'Os dois são ótimos, mas pensam mês a mês. O Sua Grana mostra o ANO INTEIRO numa tela só: janeiro a dezembro, sobra de cada mês e do ano, metas e faturas dentro do mesmo planejamento. Pra quem quer planejar o ano (e não só registrar gastos), faz bastante diferença.',
  },
  {
    q: 'Funciona no celular?',
    a: (
      <>
        Sim. Funciona no navegador de qualquer celular, sem instalar nada, e{' '}
        <IphoneAvailability />, com lembretes pra não esquecer as contas. É a
        mesma conta na web e no app. Android está no roadmap.
      </>
    ),
  },
  {
    q: 'Meus dados financeiros estão seguros?',
    a: 'Sim. Os dados ficam em bancos PostgreSQL gerenciados, com criptografia em trânsito (TLS) e em repouso, e cada acesso é validado pela sua sessão: uma conta nunca enxerga os dados de outra. Pagamentos da assinatura passam pela Stripe; o número do cartão nunca passa pelos nossos servidores. Seguimos a LGPD, com consentimento separado pra cookies de análise e marketing.',
  },
  {
    q: 'Posso apagar minha conta?',
    a: 'Pode, direto no app: Minha conta → Privacidade e meus dados → Excluir minha conta. A exclusão apaga a conta e todos os seus dados na hora (LGPD, Art. 18). Se quiser uma cópia dos seus dados antes, peça pelo e-mail privacidade@suagrana.com.',
  },
  {
    q: 'Posso usar com mais de uma pessoa? (família/casal)',
    a: 'Hoje cada conta é individual; casais costumam usar uma conta cada. Contas compartilhadas estão no roadmap.',
  },
  {
    q: 'Por que usar se eu já tenho uma planilha?',
    a: 'Planilha quebra com uma fórmula errada, não avisa o que está pra vencer, não calcula a fatura do cartão sozinha e é ruim de usar no celular. E ainda toma 1 a 2 horas por mês pra manter. O Sua Grana faz tudo isso e é grátis.',
  },
  {
    q: 'É confiável? Vocês são uma empresa?',
    a: 'Sim: produto da Xavier Tecnologia LTDA, CNPJ 43.702.960/0001-06, com sede em Fortaleza/CE. Suporte humano por WhatsApp e e-mail: você fala com pessoa, não com robô.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="border-b bg-slate-50 py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Não achou a sua?{' '}
            <a
              href="https://wa.me/5585998164001"
              className="font-semibold text-emerald-700 hover:underline"
            >
              Manda no WhatsApp
            </a>{' '}
            — respondo eu mesmo.
          </p>
        </div>
        <div className="mt-10 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-lg border bg-white px-5 py-4 transition-colors hover:border-slate-300"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-3 font-semibold text-slate-900">
                {item.q}
                <span className="text-slate-400 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
