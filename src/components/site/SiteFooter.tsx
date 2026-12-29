import Link from 'next/link'
import { Fragment } from 'react'

import type { FooterData } from '@/lib/v2/shell'

import { Logo } from './Logo'

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href)

function FooterLink({ href, label }: { href: string; label: string }) {
  return isExternal(href) ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>
}

export function SiteFooter({ footer }: { footer: FooterData }) {
  const base = [
    ...footer.bottomLinks,
    ...footer.social.map((s) => ({ label: s.platform, href: s.href })),
  ]
  return (
    <footer className="ws-footer">
      <div className="ws-wrap ws-footer__grid">
        <div className="ws-footer__brand">
          <Logo height={28} />
          {footer.tagline && <p>{footer.tagline}</p>}
          {footer.email && (
            <p className="ws-footer__contact">
              <a href={`mailto:${footer.email}`}>{footer.email}</a>
            </p>
          )}
        </div>
        {footer.columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="ws-footer__col">
            <p className="ws-eyebrow">{col.title}</p>
            <ul>
              {col.links.map((l) => (
                <li key={`${l.href}-${l.label}`}>
                  <FooterLink {...l} />
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="ws-wrap ws-footer__base">
        <p>
          © {new Date().getFullYear()} {footer.copyright.replace(/^\s*(©|\(c\))?\s*\d{4}\s*/i, '')}
        </p>
        {base.length > 0 && (
          <p>
            {base.map((l, i) => (
              <Fragment key={`${l.href}-${l.label}`}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <FooterLink {...l} />
              </Fragment>
            ))}
          </p>
        )}
      </div>
    </footer>
  )
}
