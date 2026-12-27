import { LegalPage, LegalTable } from '@/components/LegalPage'
import { ManageCookiesButton } from '@/components/ManageCookiesButton'
import { SITE } from '@/lib/site'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  'Política de Cookies',
  'Quais cookies e tecnologias similares o Sua Grana usa, pra quê, e como mudar sua escolha.',
  '/cookies/'
)

/**
 * Política de Cookies — mesmas categorias e regras da política do app
 * (Guia de cookies da ANPD, out/2022): necessários sempre; análise e
 * marketing só com consentimento, revogável em "Gerenciar cookies".
 */
export default function Page() {
  return (
    <LegalPage title="Política de Cookies" updatedAt="15 de dezembro de 2026">
      <p>
        Esta página descreve os cookies e tecnologias similares (local
        storage, session storage) usados por este site (suagrana.com) e pelo
        app {SITE.name} (app.suagrana.com). Complementa a nossa{' '}
        <a href="/privacidade/">Política de Privacidade</a>.
      </p>

      <h2>O que são cookies</h2>
      <p>
        Cookies são pequenos arquivos de texto que sites guardam no seu
        navegador para lembrar preferências, autenticar você ou medir uso.{' '}
        <strong>Local Storage</strong> e <strong>Session Storage</strong> são
        tecnologias similares com a mesma função prática.
      </p>

      <h2>Categorias que usamos</h2>

      <h3>1. Necessários (sempre ativos)</h3>
      <p>Indispensáveis para o funcionamento. Não podem ser desativados.</p>
      <LegalTable>
        <thead>
          <tr>
            <th>Nome / chave</th>
            <th>Finalidade</th>
            <th>Duração</th>
            <th>Onde</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>suagrana-landing-consent</code>
            </td>
            <td>Guarda sua escolha no banner deste site</td>
            <td>Até você limpar ou mudar a escolha</td>
            <td>Este site</td>
          </tr>
          <tr>
            <td>
              <code>sb-*</code>
            </td>
            <td>Sessão de autenticação (login)</td>
            <td>1 hora (renovação automática)</td>
            <td>App (Supabase)</td>
          </tr>
          <tr>
            <td>
              <code>grana-*</code>
            </td>
            <td>
              Preferências do app (ex.: visualização da grade) e a sua escolha
              no banner do app
            </td>
            <td>Até você limpar</td>
            <td>App</td>
          </tr>
        </tbody>
      </LegalTable>

      <h3>2. Análise (opcional — exige consentimento)</h3>
      <p>
        Ajudam a entender o uso de forma agregada e a melhorar o desempenho.
        Sem dados pessoais identificáveis. Só carregam depois que você aceita
        &quot;Análise&quot; no banner.
      </p>
      <LegalTable>
        <thead>
          <tr>
            <th>Ferramenta</th>
            <th>Finalidade</th>
            <th>Origem</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Vercel Analytics</td>
            <td>Páginas mais visitadas, contagem de visitantes</td>
            <td>Vercel</td>
          </tr>
          <tr>
            <td>Speed Insights</td>
            <td>Métricas de desempenho (Web Vitals)</td>
            <td>Vercel</td>
          </tr>
        </tbody>
      </LegalTable>

      <h3>3. Marketing (opcional — exige consentimento)</h3>
      <p>
        Usamos o <strong>Meta Pixel</strong> (Facebook/Instagram) para medir
        a eficácia dos anúncios que veiculamos nessas plataformas. Os eventos
        enviados são: navegação entre páginas, clique em &quot;criar
        conta&quot;, criação de conta e assinatura.{' '}
        <strong>Nunca enviamos</strong> seus dados financeiros, apenas o fato
        de que algum desses eventos aconteceu.
      </p>
      <p>
        O Pixel <strong>só carrega se você aceitar &quot;Marketing&quot;</strong>{' '}
        no banner. Se você recusar (ou revogar depois), apagamos os cookies{' '}
        <code>_fbp</code> e <code>_fbc</code> deste domínio.
      </p>
      <LegalTable>
        <thead>
          <tr>
            <th>Cookie</th>
            <th>Finalidade</th>
            <th>Retenção</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>_fbp</code>, <code>_fbc</code>
            </td>
            <td>Identificador do Meta Pixel — atribuição de conversões</td>
            <td>90 dias</td>
          </tr>
        </tbody>
      </LegalTable>

      <h3>Pagamento (Stripe)</h3>
      <p>
        Durante a contratação da assinatura, a Stripe usa cookies próprios
        para prevenir fraude e concluir o pagamento. Veja a{' '}
        <a
          href="https://stripe.com/br/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          política da Stripe
        </a>
        .
      </p>

      <h2>Como gerenciar seus cookies</h2>
      <ul>
        <li>
          <strong>No banner:</strong> na primeira visita você escolhe
          &quot;Apenas necessários&quot;, &quot;Personalizar&quot; ou
          &quot;Aceitar todos&quot;. Nada opcional é ligado antes disso.
        </li>
        <li>
          <strong>Mudar depois:</strong> &quot;Gerenciar cookies&quot; no
          rodapé deste site (ou do app).{' '}
          <ManageCookiesButton className="font-medium text-emerald-700 underline underline-offset-2" />
        </li>
        <li>
          <strong>No navegador:</strong> você pode bloquear ou apagar cookies a
          qualquer momento (
          <a
            href="https://support.google.com/chrome/answer/95647"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chrome
          </a>
          ,{' '}
          <a
            href="https://support.mozilla.org/pt-BR/kb/limpe-cookies-e-dados-de-sites-no-firefox"
            target="_blank"
            rel="noopener noreferrer"
          >
            Firefox
          </a>
          ,{' '}
          <a
            href="https://support.apple.com/pt-br/guide/safari/sfri11471/mac"
            target="_blank"
            rel="noopener noreferrer"
          >
            Safari
          </a>
          ). Bloquear os necessários pode impedir o login no app.
        </li>
      </ul>

      <h2>Alterações</h2>
      <p>
        Se mudarmos algo importante (ex.: uma ferramenta nova), atualizamos
        esta página e a data no topo, e o banner volta a pedir sua escolha.
      </p>
    </LegalPage>
  )
}
