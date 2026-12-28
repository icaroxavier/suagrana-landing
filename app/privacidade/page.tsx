import { LegalPage, LegalTable } from '@/components/LegalPage'
import { SITE } from '@/lib/site'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  'Política de Privacidade',
  'Como o Sua Grana trata seus dados pessoais, em conformidade com a LGPD.',
  '/privacidade/'
)

/** Mesmo texto da Política de Privacidade do app (fonte da verdade). */
export default function Page() {
  return (
    <LegalPage
      title="Política de Privacidade"
      updatedAt="28 de dezembro de 2026"
    >
      <p>
        Esta Política descreve como o <strong>{SITE.name}</strong> trata seus
        dados pessoais, em conformidade com a Lei Geral de Proteção de Dados
        (Lei nº 13.709/2018 — LGPD). Ela vale para o app e para este site.
      </p>

      <h2>1. Quem somos</h2>
      <p>
        <strong>{SITE.name}</strong> é um serviço de gestão de finanças
        pessoais (SaaS) operado pela <strong>Xavier Tecnologia LTDA</strong>{' '}
        (&quot;Xavier Tech&quot;), pessoa jurídica de direito privado optante
        pelo Simples Nacional.
      </p>
      <ul>
        <li>
          <strong>Controlador:</strong> Xavier Tecnologia LTDA
        </li>
        <li>
          <strong>CNPJ:</strong> 43.702.960/0001-06
        </li>
        <li>
          <strong>Nome fantasia:</strong> Xavier Tech
        </li>
        <li>
          <strong>Site:</strong> <a href={SITE.url}>suagrana.com</a>
        </li>
        <li>
          <strong>Canal do titular:</strong>{' '}
          <a href="mailto:privacidade@suagrana.com">privacidade@suagrana.com</a>
        </li>
      </ul>

      <h2>2. Quais dados coletamos</h2>
      <LegalTable>
        <thead>
          <tr>
            <th>Categoria</th>
            <th>Exemplos</th>
            <th>Origem</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Identificação e contato</td>
            <td>E-mail, nome (se informado), senha (hash)</td>
            <td>Você no cadastro</td>
          </tr>
          <tr>
            <td>Dados financeiros pessoais</td>
            <td>
              Lançamentos (entradas/saídas), saldos de contas, faturas de
              cartão, metas, valores a receber, recorrências
            </td>
            <td>Você ao usar o app</td>
          </tr>
          <tr>
            <td>Dados de assinatura</td>
            <td>Status, plano, datas de início/fim</td>
            <td>Stripe, Apple, Google e RevenueCat (operadores)</td>
          </tr>
          <tr>
            <td>Dados de pagamento</td>
            <td>
              <strong>
                Cartão e dados sensíveis ficam exclusivamente no Stripe.
              </strong>{' '}
              Não armazenamos nem temos acesso direto.
            </td>
            <td>Stripe</td>
          </tr>
          <tr>
            <td>Dados técnicos</td>
            <td>
              Endereço IP, User-Agent, logs de acesso, identificador de sessão
            </td>
            <td>Automaticamente ao acessar</td>
          </tr>
          <tr>
            <td>Registro de uso</td>
            <td>
              Dias em que você usou o app e a plataforma (web, iOS ou Android).
              Também contamos quantas vezes por dia cada tela e cada etapa do
              cadastro e da assinatura foi aberta, somando todo mundo: esse
              número não diz quem abriu
            </td>
            <td>Automaticamente ao usar</td>
          </tr>
          <tr>
            <td>Origem do cadastro</td>
            <td>
              De onde você chegou ao criar a conta: a rede ou o site (por
              exemplo, Instagram) e o nome da campanha do link
            </td>
            <td>Link ou site por onde você entrou</td>
          </tr>
          <tr>
            <td>Cookies e similares</td>
            <td>
              Veja a <a href="/cookies/">Política de Cookies</a>
            </td>
            <td>Seu navegador</td>
          </tr>
        </tbody>
      </LegalTable>

      <h2>3. Finalidades e bases legais</h2>
      <LegalTable>
        <thead>
          <tr>
            <th>Finalidade</th>
            <th>Base legal (LGPD)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Autenticar você e manter sua sessão</td>
            <td>Execução de contrato (Art. 7º, V)</td>
          </tr>
          <tr>
            <td>Permitir o uso das funcionalidades do app</td>
            <td>Execução de contrato (Art. 7º, V)</td>
          </tr>
          <tr>
            <td>Cobrança da assinatura</td>
            <td>Execução de contrato (Art. 7º, V)</td>
          </tr>
          <tr>
            <td>Cumprir obrigações fiscais e contábeis</td>
            <td>Obrigação legal (Art. 7º, II)</td>
          </tr>
          <tr>
            <td>Segurança, prevenção a fraude</td>
            <td>Legítimo interesse (Art. 7º, IX)</td>
          </tr>
          <tr>
            <td>Suporte ao usuário (WhatsApp/e-mail)</td>
            <td>Consentimento ou execução de contrato</td>
          </tr>
          <tr>
            <td>
              Medir quantas pessoas usam o app (contas novas, usuários ativos),
              quais recursos são usados e as mudanças de situação das
              assinaturas
            </td>
            <td>Legítimo interesse (Art. 7º, IX)</td>
          </tr>
          <tr>
            <td>
              Saber quais divulgações trazem contas e assinaturas. Não enviamos
              essa informação às redes sociais nem montamos perfil seu
            </td>
            <td>Legítimo interesse (Art. 7º, IX)</td>
          </tr>
          <tr>
            <td>
              Consultar e corrigir seu cadastro e sua assinatura quando
              necessário (nossa equipe, com registro de cada alteração)
            </td>
            <td>Execução de contrato (Art. 7º, V)</td>
          </tr>
          <tr>
            <td>Analytics (Vercel Analytics, Speed Insights)</td>
            <td>Consentimento (Art. 7º, I)</td>
          </tr>
          <tr>
            <td>Comunicações de marketing</td>
            <td>Consentimento (Art. 7º, I)</td>
          </tr>
        </tbody>
      </LegalTable>

      <h2>4. Com quem compartilhamos seus dados</h2>
      <p>
        Você é o único dono dos seus dados. Compartilhamos apenas com
        operadores estritamente necessários para operação do serviço, sob
        contrato de proteção de dados (DPA):
      </p>
      <ul>
        <li>
          <strong>Supabase</strong> — banco de dados + autenticação +
          armazenamento (Estados Unidos)
        </li>
        <li>
          <strong>Vercel</strong> — hospedagem da aplicação e deste site e
          analytics (global)
        </li>
        <li>
          <strong>Render</strong> — servidor da aplicação (API) que processa
          seus lançamentos financeiros (Estados Unidos)
        </li>
        <li>
          <strong>Neon</strong> — banco de dados onde ficam seus lançamentos
          financeiros (servidores em São Paulo, Brasil)
        </li>
        <li>
          <strong>Stripe</strong> — processamento de pagamentos e assinaturas
          (Irlanda/EUA)
        </li>
        <li>
          <strong>Apple</strong> e <strong>Google</strong> — cobrança de quem
          assina pelo aplicativo (App Store e Google Play)
        </li>
        <li>
          <strong>RevenueCat</strong> — confere as assinaturas feitas nas lojas;
          recebe só o código interno da sua conta e os dados da compra (Estados
          Unidos)
        </li>
        <li>
          <strong>Resend</strong> — envio de e-mails do serviço, como
          confirmação de cadastro e redefinição de senha (Estados Unidos)
        </li>
        <li>
          <strong>Pluggy</strong> — Open Finance (recurso em teste): só se você
          escolher conectar um banco, para trazer saldos, faturas e compras
          dessa instituição
        </li>
      </ul>
      <p>
        Não vendemos seus dados. Não os usamos para enriquecer perfil de
        marketing de terceiros. Não os enviamos para corretores de dados.
      </p>

      <h2>5. Transferência internacional</h2>
      <p>
        Como nossa infraestrutura (Supabase, Vercel, Render, Stripe, Resend)
        opera fora do Brasil, há transferência internacional dos seus dados
        para os EUA/Irlanda. Essa transferência se baseia em:
      </p>
      <ul>
        <li>
          Cláusulas contratuais padrão entre o {SITE.name} e cada operador
          (Art. 33, II LGPD); e
        </li>
        <li>Certificações dos próprios operadores (SOC 2, GDPR, etc).</li>
      </ul>

      <h2>6. Por quanto tempo guardamos seus dados</h2>
      <ul>
        <li>
          <strong>Conta ativa</strong>: enquanto sua conta existir.
        </li>
        <li>
          <strong>Após exclusão da conta</strong>: até 5 anos para dados de
          pagamento (obrigação fiscal — Stripe e nossas obrigações
          tributárias), 6 meses para logs técnicos de segurança, e
          imediatamente para o restante.
        </li>
        <li>
          <strong>Registro de uso</strong> (dias de acesso): 400 dias, ou até
          você excluir a conta.
        </li>
        <li>
          <strong>Origem do cadastro e histórico da assinatura</strong>:
          enquanto a conta existir.
        </li>
        <li>
          <strong>Registros de consentimento</strong>: pelo prazo prescricional
          de 5 anos a partir do último registro.
        </li>
        <li>
          <strong>IP e User-Agent nos registros de consentimento</strong>:
          pseudonimizados após <strong>90 dias</strong> (zeramos os 2 últimos
          octetos do IP e descartamos o User-Agent). Mantém auditoria agregada
          sem permitir identificação individual, conforme LGPD Art. 16.
        </li>
      </ul>

      <h3>6.1 Dados de terceiros (A receber)</h3>
      <p>
        Quando você cadastra um valor a receber de alguém, a descrição pode
        conter dado pessoal de outra pessoa (nome, valor). Você atua como{' '}
        <strong>controlador desses dados</strong> e nós, como{' '}
        <strong>operador</strong>. Os dados ficam isolados na sua conta e
        recomendamos que você use apelido ou iniciais.
      </p>
      <p>
        A pessoa citada tem os direitos do Art. 18 LGPD (acesso, correção,
        eliminação) e pode exercê-los entrando em contato com você. Você pode
        editar ou apagar esses dados a qualquer momento na tela{' '}
        <a href={`${SITE.appUrl}/a-receber`}>A receber</a> do app.
      </p>

      <h2>7. Seus direitos como titular</h2>
      <p>
        A LGPD garante a você (Art. 18) os seguintes direitos. Todos podem ser
        exercidos no app, em <a href={`${SITE.appUrl}/perfil`}>Meu perfil</a>{' '}
        (exportar e excluir são na hora), ou por e-mail.
      </p>
      <ul>
        <li>Confirmação da existência do tratamento</li>
        <li>Acesso aos seus dados</li>
        <li>Correção de dados incompletos, inexatos ou desatualizados</li>
        <li>
          Anonimização, bloqueio ou eliminação de dados desnecessários,
          excessivos ou tratados em desconformidade
        </li>
        <li>
          Portabilidade — você pode baixar todos os seus dados em formato JSON
          em Meu perfil → Exportar meus dados
        </li>
        <li>Eliminação dos dados tratados com base em consentimento</li>
        <li>
          Informação sobre entidades públicas e privadas com as quais
          compartilhamos
        </li>
        <li>
          Revogação do consentimento (neste site: &quot;Gerenciar
          cookies&quot;, no rodapé)
        </li>
      </ul>
      <p>
        Atenderemos cada solicitação em até <strong>15 dias</strong> (Art. 19),
        exceto se houver obrigação legal de retenção.
      </p>

      <h2>8. Segurança</h2>
      <p>
        Adotamos medidas técnicas e administrativas para proteger seus dados,
        incluindo:
      </p>
      <ul>
        <li>Conexão criptografada (HTTPS/TLS) em todas as comunicações</li>
        <li>Senhas armazenadas como hash (bcrypt via Supabase Auth)</li>
        <li>
          Isolamento de dados por usuário: cada acesso é validado pela sua
          sessão e uma conta nunca enxerga os dados de outra
        </li>
        <li>Backups automatizados criptografados</li>
        <li>Logs de acesso e auditoria</li>
      </ul>

      <h2>9. Incidentes de segurança</h2>
      <p>
        Em caso de incidente que possa causar risco ou dano relevante,
        comunicaremos você e a ANPD em prazo razoável (Art. 48 LGPD).
      </p>

      <h2>10. Crianças e adolescentes</h2>
      <p>
        O serviço é destinado a maiores de 18 anos. Não direcionamos o{' '}
        {SITE.name} ao público infantil.
      </p>

      <h2>11. Alterações desta Política</h2>
      <p>
        Mudanças significativas serão notificadas no app e poderão requerer
        novo aceite. O histórico de versões fica disponível mediante
        solicitação.
      </p>

      <h2>12. Encarregado / contato</h2>
      <p>
        Para dúvidas, solicitações de direitos, ou denúncias, fale conosco:{' '}
        <a href="mailto:privacidade@suagrana.com">privacidade@suagrana.com</a>
        . Outros assuntos:{' '}
        <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
      </p>

      <hr />
      <p className="text-xs text-slate-500">
        Esta Política foi escrita em linguagem clara, em português, sem jargão
        jurídico desnecessário, conforme orientação da ANPD.
      </p>
    </LegalPage>
  )
}
