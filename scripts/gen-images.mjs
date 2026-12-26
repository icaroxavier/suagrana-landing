/**
 * Gera as imagens estáticas da landing a partir de SVG/JPG de origem:
 *   - public/og.png               1200×630 (compartilhamento: WhatsApp, Instagram…)
 *   - public/favicon.svg, logo-1080.svg, logo-1080-clean.svg
 *   - public/apple-touch-icon.png 180×180 (ícone da tela inicial do iPhone)
 *   - public/icon-192.png / icon-512.png
 *   - app/favicon.ico             16/32/48 (PNG dentro do ICO)
 *   - public/screenshots/*-{480,720,960,1440}.webp  versões menores dos prints
 *
 * Rodar à mão quando mudar logo/prints: `node scripts/gen-images.mjs [marca|og|prints]`
 * (sem argumento gera marca e prints). O og.png só sai pedindo `og`: o texto
 * usa a fonte Segoe UI do sistema, e numa máquina sem ela a letra muda.
 * A logo vem de `lib/logo-mark.mjs`.
 * Os arquivos gerados são versionados (o build da Vercel não roda isto).
 */
import { readdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

import { logoMarkInner, logoMarkSvg } from '../lib/logo-mark.mjs'

const GREEN = '#16a34a'
const DARK = '#14532d'

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f0fdf4"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="606" width="1200" height="24" fill="${GREEN}"/>
  <svg x="80" y="80" width="96" height="96" viewBox="0 0 64 64">${logoMarkInner()}</svg>
  <text x="200" y="147" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="52" font-weight="800" fill="#0f172a">Sua Grana</text>
  <text x="80" y="290" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="66" font-weight="800" fill="#0f172a">Você sabe quanto vai</text>
  <text x="80" y="370" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="66" font-weight="800" fill="${GREEN}">sobrar em dezembro?</text>
  <text x="80" y="450" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="32" fill="#475569">Os 12 meses do seu ano em uma tela: entradas, saídas,</text>
  <text x="80" y="494" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="32" fill="#475569">cartões, metas e quanto sobra no fim.</text>
  <rect x="80" y="528" width="440" height="52" rx="26" fill="${DARK}"/>
  <text x="300" y="563" text-anchor="middle" font-family="Segoe UI, Roboto, Arial, sans-serif" font-size="26" font-weight="700" fill="#fff">Teste por 7 dias · suagrana.com</text>
</svg>`

async function png(svg, out) {
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out)
  console.log('ok', out)
}

/** ICO com PNGs dentro (aceito por todos os navegadores atuais). */
async function ico(sizes, out) {
  const pngs = await Promise.all(
    sizes.map((s) => sharp(Buffer.from(logoMarkSvg(s))).png().toBuffer())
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

const only = process.argv[2]
const wants = (step) => !only || only === step

if (only === 'og') await png(ogSvg, 'public/og.png')

if (wants('marca')) {
  writeFileSync('public/favicon.svg', logoMarkSvg() + '\n')
  writeFileSync('public/logo-1080.svg', logoMarkSvg(1080) + '\n')
  writeFileSync('public/logo-1080-clean.svg', logoMarkSvg(1080) + '\n')
  // apple-touch-icon: opaco e sem cantos arredondados (o iOS arredonda sozinho)
  await sharp(Buffer.from(logoMarkSvg(180, { rounded: false })))
    .removeAlpha()
    .png({ compressionLevel: 9 })
    .toFile('public/apple-touch-icon.png')
  await png(logoMarkSvg(192), 'public/icon-192.png')
  await png(logoMarkSvg(512), 'public/icon-512.png')
  await ico([16, 32, 48], 'app/favicon.ico')
}

// Prints: versões menores em WebP (o JPG original fica de fallback)
const dir = 'public/screenshots'
for (const f of wants('prints') ? readdirSync(dir) : []) {
  const m = f.match(/^(.+)\.jpg$/)
  if (!m) continue
  const widths = f.startsWith('mobile-') ? [480, 720] : [960, 1440]
  for (const w of widths) {
    const out = `${dir}/${m[1]}-${w}.webp`
    await sharp(`${dir}/${f}`).resize({ width: w }).webp({ quality: 78 }).toFile(out)
    console.log('ok', out)
  }
}
