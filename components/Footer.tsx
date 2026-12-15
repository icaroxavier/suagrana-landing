import Link from 'next/link'
import { Instagram } from 'lucide-react'

import { SITE } from '@/lib/site'
import { Logo } from '@/components/Logo'
import { ManageCookiesButton } from '@/components/ManageCookiesButton'

/** Alvo de toque de 40px nos links do rodapé (antes ~19px). */
const LINK = 'inline-flex min-h-10 items-center hover:text-slate-900'

export function Footer() {
  return (
    <footer className="border-t bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:pb-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <Logo size="sm" />
            <p className="mt-3 text-xs text-slate-500">
              Controle financeiro pessoal feito no Brasil.
            </p>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-emerald-700"
              title={`Instagram @${SITE.instagramHandle}`}
            >
              <Instagram className="h-4 w-4" />@{SITE.instagramHandle}
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Produto
            </p>
            <ul className="mt-2 text-sm text-slate-600">
              <li>
                <Link href="/#features" className={LINK}>
                  Funcionalidades
                </Link>
              </li>
              <li>
                <Link href="/#planos" className={LINK}>
                  Planos
                </Link>
              </li>
              <li>
                <Link href="/#faq" className={LINK}>
                  Perguntas frequentes
                </Link>
              </li>
              <li>
                <Link href={SITE.loginUrl} className={LINK}>
                  Entrar no app
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Legal
            </p>
            <ul className="mt-2 text-sm text-slate-600">
              <li>
                <Link href="/privacidade/" className={LINK}>
                  Privacidade
                </Link>
              </li>
              <li>
                <Link href="/termos/" className={LINK}>
                  Termos de uso
                </Link>
              </li>
              <li>
                <Link href="/cookies/" className={LINK}>
                  Política de cookies
                </Link>
              </li>
              <li>
                <ManageCookiesButton className={LINK} />
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Contato
            </p>
            <ul className="mt-2 text-sm text-slate-600">
              <li>
                <a
                  href={SITE.whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${LINK} whitespace-nowrap`}
                  title="Abrir WhatsApp"
                >
                  WhatsApp: {SITE.contactPhoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.contactEmail}`}
                  className={LINK}
                >
                  {SITE.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-xs text-slate-500 sm:pr-32">
          © {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
