import Link from 'next/link'
import type { ReactNode } from 'react'

import { Icon } from './Icon'

type Props = {
  href: string
  children: ReactNode
  /** primary: Growth Green. secondary: outlined. light / outline-light: on dark fields. */
  kind?: 'primary' | 'secondary' | 'light' | 'outline-light'
  size?: 'm' | 'l'
  className?: string
}

// The website's call-to-action: an Accelerator button with an arrow cell on
// its inline end. On hover, press or focus the colours stay the same; the
// square mark appears top-right and the arrow turns 45 degrees towards it.
export function Cta({ href, children, kind = 'primary', size = 'l', className }: Props) {
  const external = /^https?:\/\//.test(href)
  const cls = `rv-btn rv-btn--${size} ws-cta ws-cta--${kind}${className ? ` ${className}` : ''}`
  const inner = (
    <>
      <span className="ws-cta__label">{children}</span>
      <span className="ws-cta__go" aria-hidden="true">
        <Icon name="arrow-right" size={size === 'l' ? 20 : 16} />
      </span>
    </>
  )
  return external ? (
    <a className={cls} href={href}>
      {inner}
    </a>
  ) : (
    <Link className={cls} href={href}>
      {inner}
    </Link>
  )
}
