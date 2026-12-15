/**
 * Gera as imagens estáticas da landing a partir de SVG/JPG de origem:
 *   - public/og.png               1200×630 (compartilhamento: WhatsApp, Instagram…)
 *   - public/apple-touch-icon.png 180×180 (ícone da tela inicial do iPhone)
 *   - public/icon-192.png / icon-512.png
 *   - app/favicon.ico             16/32/48 (PNG dentro do ICO)
 *   - public/screenshots/*-{480,720,960,1440}.webp  versões menores dos prints
 *
 * Rodar à mão quando mudar logo/prints: `node scripts/gen-images.mjs`.
 * Os arquivos gerados são versionados (o build da Vercel não roda isto).
 */
import { readdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const GREEN = '#16a34a'
const DARK = '#14532d'

function iconSvg(size, rounded = true) {
  const r = rounded ? size * 0.22 : 0
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#22c55e"/><stop offset="1" stop-color="${GREEN}"/></linearGradient></defs>
  <rect width="${size}" height="${size}" rx="${r}" fill="url(#g)"/>
  <text x="50%" y="${size * 0.72}" text-anchor="middle" font-family="Segoe UI, Roboto, Arial, sans-serif"
    font-size="${size * 0.68}" font-weight="800" fill="#fff">G</text></svg>`
}

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f0fdf4"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#22c55e"/><stop offset="1" stop-color="${GREEN}"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="606" width="1200" height="24" fill="${GREEN}"/>
  <rect x="80" y="80" width="96" height="96" rx="22" fill="url(#g)"/>
  <text x="128" y="150" text-anchor="middle" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="66" font-weight="800" fill="#fff">G</text>
  <text x="200" y="147" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="52" font-weight="800" fill="#0f172a">Sua Grana</text>
  <text x="80" y="290" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="66" font-weight="800" fill="#0f172a">Você sabe quanto vai</text>
  <text x="80" y="370" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="66" font-weight="800" fill="${GREEN}">sobrar em dezembro?</text>
  <text x="80" y="450" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="32" fill="#475569">Os 12 meses do seu ano em uma tela: entradas, saídas,</text>
  <text x="80" y="494" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="32" fill="#475569">cartões, metas e quanto sobra no fim.</text>
  <rect x="80" y="528" width="330" height="52" rx="26" fill="${DARK}"/>
  <text x="245" y="563" text-anchor="middle" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="26" font-weight="700" fill="#fff">Grátis · suagrana.com</text>
</svg>`

async function png(svg, out) {
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out)
  console.log('ok', out)
}

/** ICO com PNGs dentro (aceito por todos os navegadores atuais). */
async function ico(sizes, out) {
  const pngs = await Promise.all(
    sizes.map((s) => sharp(Buffer.from(iconSvg(s, s >= 32))).png().toBuffer())
  )
  const header = Buffer.alloc(6 + 16 * sizes.length)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(sizes.length, 4)
  let offset = header.length
  sizes.forEach((s, i) => {
    const e = 6 + 16 * i
    header.writeUInt8(s >= 256 ? 0 : s, e)
    header.writeUInt8(s >= 256 ? 0 : s, e + 1)
    header.writeUInt8(0, e + 2)
    header.writeUInt8(0, e + 3)
    header.writeUInt16LE(1, e + 4)
    header.writeUInt16LE(32, e + 6)
    header.writeUInt32LE(pngs[i].length, e + 8)
    header.writeUInt32LE(offset, e + 12)
    offset += pngs[i].length
  })
  writeFileSync(out, Buffer.concat([header, ...pngs]))
  console.log('ok', out)
}

await png(ogSvg, 'public/og.png')
// apple-touch-icon: sem cantos arredondados (o iOS arredonda sozinho)
await png(iconSvg(180, false), 'public/apple-touch-icon.png')
await png(iconSvg(192), 'public/icon-192.png')
await png(iconSvg(512), 'public/icon-512.png')
await ico([16, 32, 48], 'app/favicon.ico')

// Prints: versões menores em WebP (o JPG original fica de fallback)
const dir = 'public/screenshots'
for (const f of readdirSync(dir)) {
  const m = f.match(/^(.+)\.jpg$/)
  if (!m) continue
  const widths = f.startsWith('mobile-') ? [480, 720] : [960, 1440]
  for (const w of widths) {
    const out = `${dir}/${m[1]}-${w}.webp`
    await sharp(`${dir}/${f}`).resize({ width: w }).webp({ quality: 78 }).toFile(out)
    console.log('ok', out)
  }
}
