# Sua Grana — Landing

Site de marketing do [Sua Grana](https://suagrana.com), app de finanças pessoais que mostra os 12 meses do ano em uma tela: quanto entra, quanto sai e quanto sobra no fim.

*Marketing site for Sua Grana, a personal finance app that shows your whole year on one screen. Static Next.js site with consent-gated analytics and SEO.*

**No ar:** [suagrana.com](https://suagrana.com)

![Grade anual do Sua Grana, com os 12 meses do ano em uma tela](public/screenshots/desktop-grade.jpg)

## Destaques

- **Site 100% estático:** `output: 'export'` gera HTML puro, servido direto da CDN, sem servidor.
- **Privacidade (LGPD):** Vercel Analytics e Speed Insights só carregam depois do consentimento, que pode ser revisto no rodapé.
- **Origem das visitas sem rastrear pessoas:** os links para o app levam só a rede e a campanha. Identificadores de clique (`fbclid`, `gclid`, `ttclid`) são descartados e nada é salvo no navegador.
- **SEO:** metadata, Open Graph, sitemap, robots e JSON-LD `SoftwareApplication`.
- **Selo da App Store automático:** o site consulta a API pública da Apple e só mostra o selo quando o app está na loja.

## Stack

- Next.js 16 (App Router) e React 19
- TypeScript
- Tailwind CSS 3
- lucide-react
- Vercel Analytics e Speed Insights

## Rodar local

```bash
npm install
npm run dev   # http://localhost:3000
```

Não precisa de variáveis de ambiente.

| Comando | O que faz |
| --- | --- |
| `npm run build` | Gera o site estático em `out/` |
| `npm run lint` | Roda o ESLint |
| `npm test` | Testa as regras de origem das visitas (`lib/origin.mjs`) |

## Rotas

- `/`: página principal
- `/privacidade`: Política de Privacidade
- `/termos`: Termos de Uso
- `/cookies`: Política de Cookies

## Estrutura

```
app/          páginas, metadata global, sitemap e robots
components/   seções da página, banner de cookies e selo da App Store
lib/          constantes do site, SEO, consentimento e origem das visitas
public/       ícones, imagem de compartilhamento e prints do app
scripts/      geração de ícones e imagens
tests/        testes da origem das visitas
```

## Manutenção

- **Nome, links e contato:** `lib/site.ts`.
- **Preços:** `Pricing.tsx`, `FAQ.tsx` e `FinalCTA.tsx` em `components/`, o JSON-LD em `app/layout.tsx` e a descrição em `lib/site.ts`.
- **Cores:** `tailwind.config.ts`.
