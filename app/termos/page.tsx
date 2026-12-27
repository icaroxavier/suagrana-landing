import { LegalPage } from '@/components/LegalPage'
import { SITE } from '@/lib/site'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  'Termos de Uso',
  'Termos de Uso do Sua Grana: assinatura, teste de 7 dias, cobrança, cancelamento, seus dados e suas responsabilidades.',
  '/termos/'
)

/** Mesmo texto dos Termos de Uso do app (fonte da verdade). */
export default function Page() {
  return (
    <LegalPage title="Termos de Uso">
      <p>
        Estes Termos regem sua relação com o <strong>{SITE.name}</strong>,
        serviço de gestão de finanças pessoais operado por{' '}
        <strong>Xavier Tecnologia LTDA</strong> (&quot;Xavier Tech&quot;),
        inscrita no CNPJ sob o nº <strong>43.702.960/0001-06</strong>. Ao se
        cadastrar, você concorda com este documento e com a{' '}
        <a href="/privacidade/">Política de Privacidade</a>. Se não concordar,
        não use o serviço.
      </p>

      <h2>1. O que é o {SITE.name}</h2>
      <p>
        Aplicativo (web, iOS e Android) que permite registrar lançamentos
        financeiros pessoais (entradas, saídas, recorrências, cartões, metas,
        valores a receber) e visualizá-los em grade ano × mês, com projeções e
        relatórios.
      </p>

      <h2>2. Cadastro e responsabilidade pela conta</h2>
      <ul>
        <li>
          Você precisa ser maior de 18 anos (ou emancipado) e ter capacidade
          civil.
        </li>
        <li>Os dados de cadastro devem ser verdadeiros e atuais.</li>
        <li>
          Você é responsável pela guarda da sua senha. Suspeita de
          comprometimento? Troque imediatamente.
        </li>
        <li>Cada conta é pessoal e intransferível.</li>
      </ul>

      <h2>3. Assinatura, teste e cobrança</h2>
      <ul>
        <li>
          O {SITE.name} é um serviço <strong>por assinatura</strong>, sem
          anúncios. Existe um único plano, com todas as funções. Você escolhe a
          frequência do pagamento (mensal ou anual), com o preço mostrado na
          tela no momento da contratação.
        </li>
        <li>
          <strong>Teste de 7 dias:</strong> na primeira assinatura você usa tudo
          por 7 dias sem pagar. É preciso cadastrar uma forma de pagamento para
          começar. Quando o teste termina,{' '}
          <strong>a assinatura é cobrada automaticamente</strong> na frequência
          escolhida, a menos que você cancele antes. O teste vale uma vez por
          pessoa.
        </li>
        <li>
          <strong>Contas que já existiam</strong> quando a assinatura passou a
          ser obrigatória têm 7 dias, contados do primeiro acesso depois da
          mudança, para decidir, sem cadastrar pagamento e sem cobrança
          automática.
        </li>
        <li>
          A assinatura é <strong>renovada automaticamente</strong> ao fim de
          cada período, até você cancelar.
        </li>
        <li>
          <strong>Cancelamento:</strong> a qualquer momento. Quem assinou pela
          web cancela em &quot;Perfil&quot;; quem assinou pelo aplicativo cancela nas
          assinaturas da App Store ou do Google Play. O acesso continua até o
          fim do período já pago (ou do teste).
        </li>
        <li>
          <strong>Pagamento recusado:</strong> avisamos no app e você tem 7 dias
          para trocar a forma de pagamento. Depois disso o acesso é suspenso até
          a regularização.
        </li>
        <li>
          <strong>Sem assinatura ativa</strong> o acesso fica bloqueado, mas
          seus dados continuam guardados: você pode baixá-los, excluir a conta
          ou assinar de novo quando quiser.
        </li>
        <li>
          A cobrança é feita pela <strong>Stripe</strong> (web), pela{' '}
          <strong>Apple</strong> (App Store) ou pelo <strong>Google</strong>{' '}
          (Google Play). Não temos acesso ao número do seu cartão.
        </li>
        <li>
          <strong>Reembolso:</strong> você pode pedir reembolso integral em até{' '}
          <strong>7 dias corridos</strong> a partir da data da cobrança,
          conforme o direito de arrependimento do Art. 49 do Código de Defesa do
          Consumidor. Compras feitas pela App Store ou pelo Google Play são
          reembolsadas pela própria loja. Depois desse prazo, a cobrança do
          ciclo já consumido não é reembolsável, mas você pode cancelar a
          renovação para evitar próximas cobranças.
        </li>
      </ul>

      <h2>4. Uso aceitável</h2>
      <p>Você se compromete a NÃO:</p>
      <ul>
        <li>Usar o serviço para fins ilegais ou fraudulentos</li>
        <li>
          Tentar acessar, modificar ou interferir em dados de outros usuários
        </li>
        <li>
          Executar ataques (DDoS, injeção, scraping em escala, etc) contra a
          plataforma
        </li>
        <li>Compartilhar sua conta com terceiros</li>
        <li>
          Usar o serviço para tratar dados pessoais de terceiros sem base legal
        </li>
        <li>Fazer engenharia reversa, copiar ou redistribuir o software</li>
      </ul>
      <p>
        Violações podem levar à suspensão ou exclusão da conta sem prévio
        aviso.
      </p>

      <h2>5. Sua propriedade sobre os dados</h2>
      <p>
        Você é o único dono dos lançamentos financeiros que registra. Em
        nenhuma hipótese pleiteamos propriedade sobre esses dados.
      </p>
      <p>
        Você pode <strong>exportar todos os seus dados em JSON</strong> a
        qualquer momento em &quot;Meu perfil&quot;.
      </p>

      <h2>6. Disponibilidade do serviço</h2>
      <p>
        Mantemos o serviço acessível em modo de melhor esforço (best effort).
        Não garantimos disponibilidade 24/7 e não somos responsáveis por danos
        causados por indisponibilidades técnicas eventuais.
      </p>
      <p>
        Manutenções programadas serão comunicadas no app sempre que possível.
      </p>

      <h2>7. Limitação de responsabilidade</h2>
      <p>
        O {SITE.name} é uma{' '}
        <strong>ferramenta de organização financeira pessoal</strong>. Não
        somos consultor financeiro, contador ou planejador, e os relatórios e
        projeções têm caráter meramente informativo.
      </p>
      <p>
        Decisões financeiras (investir, contratar dívida, mudar de plano de
        saúde, etc) tomadas com base em informações do app são de sua inteira
        responsabilidade.
      </p>
      <p>
        Em qualquer caso, nossa responsabilidade fica limitada ao valor pago
        por você nos últimos 12 meses.
      </p>

      <h2>8. Propriedade intelectual</h2>
      <p>
        Marca, logo, design e código do {SITE.name} pertencem ao controlador.
        O uso do serviço não transfere nenhum direito sobre esses ativos.
      </p>

      <h2>9. Encerramento e exclusão da conta</h2>
      <ul>
        <li>
          <strong>Por você:</strong> a qualquer momento em &quot;Meu perfil
          &gt; Excluir minha conta&quot;. Todos os dados pessoais são apagados,
          exceto os que devem ser retidos por obrigação legal.
        </li>
        <li>
          <strong>Por nós:</strong> em caso de violação destes Termos, fraude
          ou uso indevido, podemos suspender ou excluir a conta.
        </li>
      </ul>

      <h2>10. Alterações nestes Termos</h2>
      <p>
        Mudanças significativas serão comunicadas no app. Se você continuar
        usando o serviço após o aviso, considera-se que concordou com as
        mudanças. Caso contrário, você pode encerrar a conta.
      </p>

      <h2>11. Lei aplicável e foro</h2>
      <p>
        Estes Termos são regidos pela legislação brasileira. Fica eleito o
        foro da <strong>Comarca de Fortaleza, Estado do Ceará</strong>, para
        dirimir controvérsias, ressalvada a competência do foro do domicílio
        do consumidor quando aplicável (CDC).
      </p>

      <h2>12. Contato</h2>
      <p>
        Dúvidas sobre estes Termos:{' '}
        <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
      </p>
    </LegalPage>
  )
}
