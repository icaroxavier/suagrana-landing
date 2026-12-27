import type { ReactNode } from 'react'

import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'

/**
 * Data da versão dos textos legais. Os textos seguem os do app
 * (`src/features/legal/*.tsx` no repo icaroxavier/grana — fonte da
 * verdade): mudou lá, atualize aqui e esta data junto.
 */
export const LEGAL_UPDATED_AT = '26 de dezembro de 2026'

/** Moldura das páginas legais: cabeçalho, data e tipografia (`.legal`). */
export function LegalPage({
  title,
  updatedAt = LEGAL_UPDATED_AT,
  children,
}: {
  title: string
  /** Só quando a página não mudou junto com as outras. */
  updatedAt?: string
  children: ReactNode
}) {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">
          Última atualização: {updatedAt}
        </p>
        <article className="legal mt-8">{children}</article>
      </main>
      <Footer />
    </>
  )
}

/** Tabela que rola de lado em telas estreitas (sem estourar a página). */
export function LegalTable({ children }: { children: ReactNode }) {
  return (
    <div className="legal-table" role="region" tabIndex={0}>
      <table>{children}</table>
    </div>
  )
}
