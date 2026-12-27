/**
 * Constantes do site — centralizadas pra serem usadas em metadata, sitemap,
 * robots, og-image, etc. Trocar só aqui pra propagar pra tudo.
 */
export const SITE = {
  name: 'Sua Grana',
  tagline: 'Veja seu ano financeiro inteiro em uma tela. Saiba quanto sobra em dezembro.',
  shortDescription:
    'O app que mostra os 12 meses do seu ano em uma tela: quanto entra, quanto sai e quanto sobra no fim. Recorrências, cartões, metas e contas. 7 dias de teste, na web e no iPhone.',
  longDescription:
    'Pare de planejar mês a mês. O Sua Grana monta janeiro a dezembro em uma tela só: você cadastra suas recorrências uma vez e o app projeta o ano inteiro. Veja quanto sobra todo mês, o que está pra vencer, a fatura de cada cartão (à vista ou parcelado), suas metas com aporte mensal, o saldo real das contas, quem te deve e um resumo do ano. Um plano só, com tudo incluído e sem anúncios: 7 dias grátis, depois R$ 399,90 por ano ou R$ 49,90 por mês.',
  url: 'https://suagrana.com',
  appUrl: 'https://app.suagrana.com',
  loginUrl: 'https://app.suagrana.com/login',
  /** "Testar 7 dias grátis": o app já abre em "Criar conta". */
  signupUrl: 'https://app.suagrana.com/login?criar=1',
  /**
   * App iOS. O selo "Baixar na App Store" só aparece quando o app está de
   * fato na loja: `AppStoreBadge` consulta a API pública da Apple (iTunes
   * lookup) no navegador. Enquanto não estiver, mostra "Em breve no iPhone".
   * Não precisa redeploy quando a Apple aprovar.
   */
  appStoreId: '6812923463',
  appStoreUrl: 'https://apps.apple.com/br/app/sua-grana/id6812923463',
  /** Selo oficial da Apple (pt-BR), servido pela própria Apple. */
  appStoreBadgeUrl:
    'https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/pt-br',
  contactEmail: 'contato@suagrana.com',
  contactPhoneDisplay: '(85) 99816-4001',
  /**
   * Handle do Instagram (sem @). Instagram não aceita ponto em username,
   * por isso usamos "ponto" por extenso pra manter a marca "suagrana.com".
   */
  instagramHandle: 'suagranapontocom',
  instagramUrl: 'https://instagram.com/suagranapontocom',
  /** Mesmo nome de usuário nas três redes. */
  tiktokUrl: 'https://www.tiktok.com/@suagranapontocom',
  youtubeUrl: 'https://www.youtube.com/@suagranapontocom',
  /**
   * URL de WhatsApp com mensagem pré-preenchida. Trocar o número edita
   * só este lugar; usado no SupportButton, no Footer e em qualquer CTA.
   */
  whatsappUrl(message?: string): string {
    const text = encodeURIComponent(
      message ?? 'Olá! Vim pelo Sua Grana e tenho uma dúvida:'
    )
    return `https://wa.me/5585998164001?text=${text}`
  },
  locale: 'pt_BR',
  themeColor: '#16a34a',
}
