import type { ReactNode } from 'react'

import { IphoneAvailability } from '@/components/AppStoreBadge'
import { SITE } from '@/lib/site'

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: 'Quanto custa?',
    a: 'É um plano só, com todas as funções e sem anúncios: R$ 399,90 por ano (cerca de R$ 33,33 por mês) ou R$ 49,90 por mês. Os primeiros 7 dias são grátis: você cadastra uma forma de pagamento e só é cobrado quando o teste termina. Se cancelar antes, não paga nada.',
  },
  {
    q: 'E se eu assinar e me arrepender?',
    a: 'Você tem 7 dias pra pedir reembolso integral, sem precisar justificar (CDC, Art. 49). Depois disso, dá pra cancelar a qualquer momento em Meu perfil, e você continua usando até o fim do período já pago. Quem assina pelo aplicativo cancela e pede reembolso na própria loja (App Store ou Google Play).',
  },
  {
    q: 'Qual a diferença pro Mobills / Organizze?',
    a: 'Os dois são ótimos e também preveem saldo e geram relatórios. No Sua Grana, o ANO INTEIRO é a tela principal: janeiro a dezembro numa grade que você edita e paga ali mesmo, com a sobra de cada mês, metas e faturas no mesmo planejamento. Pra quem quer planejar o ano (e não só registrar gastos), faz bastante diferença.',
  },
  {
    q: 'Funciona no celular?',
    a: (
      <>
        Sim. Funciona no navegador de qualquer celular, sem instalar nada, e{' '}
        <IphoneAvailability />, com lembretes pra não esquecer as contas. É a
        mesma conta na web e no app. No Android, o app está em teste na
        Google Play e chega em breve; até lá, use pelo navegador do celular.
      </>
    ),
  },
  {
    q: 'Meus dados financeiros estão seguros?',
    a: 'Sim. Os dados ficam em bancos PostgreSQL gerenciados, com criptografia em trânsito (TLS) e em repouso, e cada acesso é validado pela sua sessão: uma conta nunca enxerga os dados de outra. Pagamentos da assinatura passam pela Stripe, pela Apple ou pelo Google; o número do cartão nunca passa pelos nossos servidores. Seguimos a LGPD, com consentimento separado pra cookies de análise e marketing.',
  },
  {
    q: 'Posso apagar minha conta?',
    a: 'Pode, direto no app: Meu perfil → Excluir minha conta. A exclusão apaga a conta e todos os seus dados na hora (LGPD, Art. 18). Quer uma cópia antes? Em Meu perfil → Exportar meus dados você baixa tudo num arquivo, na hora. Outras solicitações sobre seus dados: privacidade@suagrana.com.',
  },
  {
    q: 'Dá pra separar pessoal e empresa? E usar em casal?',
    a: 'Dá pra separar, sim: com os Espaços você cria várias grades isoladas na mesma conta (por exemplo, uma pessoal e uma da empresa/PJ), sem custo extra e sem limite. Compartilhar um espaço com outra pessoa ainda não existe; hoje casais costumam usar uma conta cada.',
  },
  {
    q: 'Por que usar se eu já tenho uma planilha?',
    a: 'Planilha quebra com uma fórmula errada, não avisa o que está pra vencer, não calcula a fatura do cartão sozinha e é ruim de usar no celular. E ainda toma 1 a 2 horas por mês pra manter. O Sua Grana faz tudo isso por você, e dá pra testar por 7 dias antes de pagar.',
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
              href={SITE.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-700 hover:underline"
            >
              Manda no WhatsApp
            </a>{' '}
            ou escreve pra{' '}
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="font-semibold text-emerald-700 hover:underline"
            >
              {SITE.contactEmail}
            </a>
            . Quem responde é gente, não robô.
          </p>
        </div>
        <div className="mt-10 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-lg border bg-white px-5 py-4 transition-colors hover:border-slate-300"
            >
              <summary className="-mx-5 -my-4 flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="text-xl leading-none text-slate-400 transition-transform group-open:rotate-45"
                >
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
