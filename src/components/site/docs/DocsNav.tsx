import Link from 'next/link'

import type { DocTreeSection } from '@/lib/v2/docs'
import { Icon } from '../Icon'

/** The docs sidebar, ported from v2. On small screens it folds into a disclosure above the page. */
export function DocsNav({
  tree,
  current,
  labels,
}: {
  tree: DocTreeSection[]
  current?: number
  /** From Documentation → Docs page. */
  labels: { home: string; fold: string }
}) {
  const list = (
    <ul className="ws-docnav__sections">
      <li>
        <Link
          href="/docs"
          className="ws-docnav__link ws-docnav__home"
          aria-current={current === undefined ? 'page' : undefined}
        >
          {labels.home}
        </Link>
      </li>
      {tree.map((s) => (
        <li key={s.id}>
          <p className="ws-docnav__title">{s.title}</p>
          <ul>
            {s.pages.map((p) => (
              <li key={p.id}>
                <Link
                  href={p.href}
                  className="ws-docnav__link"
                  aria-current={p.id === current ? 'page' : undefined}
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
  return (
    <nav className="ws-docnav" aria-label="Documentation">
      <details className="ws-docnav__fold">
        <summary>
          {labels.fold}
          <Icon name="chevron-down" size={20} />
        </summary>
        {list}
      </details>
      <div className="ws-docnav__full">{list}</div>
    </nav>
  )
}
