import { Check, X } from 'lucide-react'

type Row = {
  feature: string
  suaGrana: boolean | string
  mobills: boolean | string
  organizze: boolean | string
  planilha: boolean | string
}

const rows: Row[] = [
  { feature: 'Ver o ano inteiro em uma tela', suaGrana: true, mobills: false, organizze: false, planilha: '⚠️ com fórmula' },
  { feature: 'Sobra do ano calculada automaticamente', suaGrana: true, mobills: '⚠️ só mês', organizze: '⚠️ só mês', planilha: false },
  { feature: 'Cadastra recorrência uma vez (e o ano inteiro aparece)', suaGrana: true, mobills: true, organizze: true, planilha: false },
  { feature: 'Faturas de cartão com parcelamento automático', suaGrana: true, mobills: true, organizze: true, planilha: false },
  { feature: 'Alertas de pendências (atrasado, vence hoje, próximos)', suaGrana: true, mobills: true, organizze: true, planilha: false },
  { feature: 'Metas com aporte dentro do planejamento do mês', suaGrana: true, mobills: '?', organizze: '?', planilha: '⚠️ manual' },
  { feature: 'Dashboard de projeção do ano', suaGrana: true, mobills: '⚠️ só mês', organizze: '⚠️ só mês', planilha: false },
  { feature: 'Todas as funções liberadas no plano grátis', suaGrana: '✓ com anúncios', mobills: '?', organizze: '?', planilha: true },
  { feature: 'LGPD + criptografia + opt-in granular', suaGrana: true, mobills: '?', organizze: '?', planilha: false },
]

/**
 * Tabela comparativa Sua Grana vs Mobills vs Organizze vs Planilha.
 *
 * Critério: só lista o que sabemos / é documentado. "?" pra coisas que
 * concorrentes não explicitam — sem mentir.
 */
export function Comparison() {
  return (
    <section id="comparacao" className="border-b bg-slate-50 py-20">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Por que Sua Grana e{' '}
            <span className="text-income">não Mobills, Organizze ou planilha?</span>
          </h2>
          <p className="mt-4 text-balance text-lg text-slate-600">
            Comparação honesta. Todos os 3 concorrentes têm features ótimas. A
            diferença é que só o Sua Grana monta o ano inteiro de uma vez.
          </p>
        </div>

        {/* No celular a tabela rola de lado: aviso + sombra na borda direita
            e a coluna "Recurso" fixa, pra ficar claro que há mais colunas. */}
        <p className="mt-10 text-center text-xs font-medium text-slate-500 md:hidden">
          Deslize a tabela para o lado para ver todas as colunas →
        </p>
        <div className="relative mt-3 md:mt-12">
          <div
            className="overflow-x-auto rounded-xl border bg-white shadow-sm"
            tabIndex={0}
            role="region"
            aria-label="Tabela comparativa (role para o lado)"
          >
          <table className="w-full min-w-[620px] text-sm">
            <thead>
              <tr className="border-b bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
                <th className="sticky left-0 z-10 bg-slate-50 px-4 py-3 text-left font-semibold">Recurso</th>
                <th className="px-3 py-3 text-center font-bold text-emerald-700">Sua Grana</th>
                <th className="px-3 py-3 text-center font-semibold">Mobills</th>
                <th className="px-3 py-3 text-center font-semibold">Organizze</th>
                <th className="px-3 py-3 text-center font-semibold">Planilha</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.feature}
                  className={`border-b last:border-b-0 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}`}
                >
                  <td
                    className={`sticky left-0 z-10 max-w-[150px] px-4 py-3 text-left font-medium text-slate-800 sm:max-w-none ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                  >
                    {row.feature}
                  </td>
                  <Cell value={row.suaGrana} highlight />
                  <Cell value={row.mobills} />
                  <Cell value={row.organizze} />
                  <Cell value={row.planilha} />
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-px right-px w-10 rounded-r-xl bg-gradient-to-l from-slate-900/10 to-transparent md:hidden"
          />
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">
          Concorrentes: baseado nos sites oficiais e planos pagos comparáveis
          (junho/2026); &quot;?&quot; = não documentado. Errei algo?{' '}
          <a href="mailto:contato@suagrana.com" className="underline hover:text-slate-700">
            me avisa
          </a>
          .
        </p>
      </div>
    </section>
  )
}

function Cell({ value, highlight }: { value: boolean | string; highlight?: boolean }) {
  if (value === true) {
    return (
      <td className={`px-3 py-3 text-center ${highlight ? 'bg-emerald-50/40' : ''}`}>
        <Check className="mx-auto h-5 w-5 text-emerald-600" strokeWidth={3} />
      </td>
    )
  }
  if (value === false) {
    return (
      <td className="px-3 py-3 text-center">
        <X className="mx-auto h-5 w-5 text-slate-300" />
      </td>
    )
  }
  return (
    <td className={`px-3 py-3 text-center text-xs font-medium text-slate-600 ${highlight ? 'bg-emerald-50/40' : ''}`}>
      {value}
    </td>
  )
}
