import Link from 'next/link'

import { Logo } from './Logo'
import type { FooterColumn, ShellActions, ShellBrand } from './shell'

type Props = { columns: FooterColumn[]; brand: ShellBrand; actions: ShellActions }

const isExternal = (href: string) => /^https?:\/\//.test(href)

function FooterLink({ href, label }: { href: string; label: string }) {
  return isExternal(href) ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>
}

export function SiteFooter({ columns, brand, actions }: Props) {
  return (
    <footer className="ws-footer">
      <div className="ws-wrap ws-footer__grid">
        <div className="ws-footer__brand">
          <Logo height={28} />
          <p>{brand.tagline}.</p>
          <p className="ws-footer__contact">
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="ws-footer__col">
            <p className="ws-eyebrow">{col.title}</p>
            <ul>
              {col.links.map((l) => (
                <li key={l.href}>
                  <FooterLink {...l} />
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="ws-wrap ws-footer__base">
        <p>
          © {new Date().getFullYear()} {brand.copyright}
        </p>
        <p>
          <FooterLink href={actions.primary.href} label={actions.primary.label} />
          <span aria-hidden="true"> · </span>
          <Link href="/contact">Contact</Link>
        </p>
      </div>
    </footer>
  )
}
