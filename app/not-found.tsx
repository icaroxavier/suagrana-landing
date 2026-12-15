import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Página não encontrada',
  robots: { index: false, follow: true },
}

/** 404 em PT-BR com a marca e saída pra home e pro app. */
export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
          Erro 404
        </p>
        <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          Essa página não existe (ou mudou de lugar)
        </h1>
        <p className="mt-4 text-balance text-base text-slate-600">
          O link pode estar errado ou desatualizado. Volte pro início ou entre
          direto no app, que é grátis.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Ir para o início
          </Link>
          <Link
            href={SITE.loginUrl}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-income px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
          >
            Abrir o Sua Grana
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
