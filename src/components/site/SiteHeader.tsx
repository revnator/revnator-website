'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type CSSProperties, type FocusEvent, useEffect, useRef, useState } from 'react'

import { Cta } from './Cta'
import { Icon } from './Icon'
import { Logo } from './Logo'
import type { NavItem, ShellActions } from '@/lib/v2/shell'

const isCurrent = (path: string, href: string) =>
  href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)

const isExternal = (href: string) => /^https?:\/\//.test(href)

type Props = { nav: NavItem[]; actions: ShellActions }

export function SiteHeader({ nav, actions }: Props) {
  const path = usePathname() ?? '/'
  const [open, setOpen] = useState<number | null>(null) // desktop mega menu
  const [drawer, setDrawer] = useState(false) // mobile
  const bar = useRef<HTMLElement>(null)

  // Close menus on navigation.
  useEffect(() => {
    setOpen(null)
    setDrawer(false)
  }, [path])

  // Escape closes and returns focus; a click outside closes.
  useEffect(() => {
    if (open === null && !drawer) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const btn = bar.current?.querySelector<HTMLButtonElement>(
        open !== null ? `[data-menu="${open}"]` : '[data-drawer]',
      )
      setOpen(null)
      setDrawer(false)
      btn?.focus()
    }
    const onDown = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open, drawer])

  // The open drawer covers the page, so everything outside the header goes inert
  // (out of the tab order and the accessibility tree) and focus moves into it.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-drawer-open', drawer)
    if (!drawer) return
    const header = bar.current
    const outside = Array.from(document.body.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && !el.contains(header) && !el.inert,
    )
    // The header may sit inside a wrapper: make its siblings inert too.
    let node: HTMLElement | null = header
    while (node && node.parentElement && node.parentElement !== document.body) {
      for (const sib of Array.from(node.parentElement.children)) {
        if (sib !== node && sib instanceof HTMLElement && !sib.inert) outside.push(sib)
      }
      node = node.parentElement
    }
    outside.forEach((el) => (el.inert = true))
    header?.querySelector<HTMLElement>('#drawer a, #drawer summary')?.focus()
    return () => outside.forEach((el) => (el.inert = false))
  }, [drawer])

  // The drawer only exists below 64rem: close it when the viewport grows past that,
  // or the scroll lock and inert page would stay behind.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 64rem)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setDrawer(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // A mega menu closes when keyboard focus leaves its item.
  const onMenuBlur = (e: FocusEvent<HTMLLIElement>) => {
    const next = e.relatedTarget
    if (next instanceof Node && e.currentTarget.contains(next)) return
    if (next === null) return // focus went to the page body, e.g. a click on empty space
    setOpen(null)
  }

  // The one current mark in the bar: the section you are in.
  const currentIndex = nav.findIndex((item) =>
    'href' in item
      ? isCurrent(path, item.href)
      : item.menu.some((g) => g.links.some((l) => isCurrent(path, l.href))) ||
        (item.overview && isCurrent(path, item.overview.href)) ||
        (item.feature && isCurrent(path, item.feature.href.split('#')[0])),
  )

  const secondaryLink = (className: string) => {
    const s = actions.secondary
    if (!s) return null
    return isExternal(s.href) ? (
      <a className={className} href={s.href}>
        {s.label}
      </a>
    ) : (
      <Link className={className} href={s.href}>
        {s.label}
      </Link>
    )
  }

  return (
    <header className="ws-header" ref={bar}>
      <div className="ws-header__bar ws-wrap">
        <Link href="/" className="ws-header__brand" aria-label="Revnator home">
          <Logo height={26} label={null} />
        </Link>

        <nav className="ws-nav" aria-label="Main">
          <ul>
            {nav.map((item, i) => (
              <li
                key={item.label}
                className="ws-nav__item"
                onBlur={'href' in item ? undefined : onMenuBlur}
              >
                {'href' in item ? (
                  <Link
                    href={item.href}
                    className="ws-nav__link"
                    aria-current={currentIndex === i ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <button
                      type="button"
                      className="ws-nav__link"
                      data-menu={i}
                      aria-expanded={open === i}
                      aria-controls={`menu-${i}`}
                      data-current={currentIndex === i || undefined}
                      onClick={() => setOpen(open === i ? null : i)}
                    >
                      {item.label}
                      <Icon name="chevron-down" size={16} className="ws-nav__chev" />
                    </button>
                    <div className="ws-mega" id={`menu-${i}`} hidden={open !== i}>
                      <div className="ws-wrap ws-mega__inner">
                        <div
                          className={`ws-mega__groups${item.menu.length > 1 ? ' ws-mega__groups--multi' : ''}`}
                          style={
                            item.menu.length > 1
                              ? ({ '--groups': item.menu.length } as CSSProperties)
                              : undefined
                          }
                        >
                          {item.menu.map((g) => (
                            <div key={g.title} className="ws-mega__group">
                              <p className="ws-eyebrow">{g.title}</p>
                              <ul className="ws-mega__links">
                                {g.links.map((l) => (
                                  <li key={l.href}>
                                    <Link
                                      href={l.href}
                                      className="ws-mega__link"
                                      aria-current={isCurrent(path, l.href) ? 'page' : undefined}
                                    >
                                      {l.icon && (
                                        <span className="ws-mega__icon">
                                          <Icon name={l.icon} />
                                        </span>
                                      )}
                                      <span>
                                        <span className="ws-mega__label">{l.label}</span>
                                        {l.text && <span className="ws-mega__text">{l.text}</span>}
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          {item.overview && (
                            <Link href={item.overview.href} className="ws-more ws-mega__overview">
                              {item.overview.label} <Icon name="arrow-right" size={16} />
                            </Link>
                          )}
                        </div>
                        {item.feature && (
                          <Link href={item.feature.href} className="ws-mega__feature">
                            <span className="ws-eyebrow ws-eyebrow--on-dark">
                              {item.feature.eyebrow}
                            </span>
                            <span className="ws-mega__feature-title">{item.feature.title}</span>
                            <span className="ws-mega__feature-go">
                              {item.feature.linkLabel} <Icon name="arrow-right" size={16} />
                            </span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="ws-header__actions">
          {secondaryLink('rv-btn rv-btn--ghost ws-hide-s')}
          <Cta href={actions.primary.href} size="m" className="ws-header__cta">
            {actions.primary.label}
          </Cta>
          <button
            type="button"
            className="rv-btn rv-btn--ghost rv-btn--icon ws-header__menu"
            data-drawer
            aria-expanded={drawer}
            aria-controls="drawer"
            aria-label={drawer ? 'Close menu' : 'Open menu'}
            onClick={() => setDrawer(!drawer)}
          >
            <Icon name={drawer ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      <div className="ws-drawer" id="drawer" hidden={!drawer}>
        <nav aria-label="Menu" className="ws-wrap">
          {nav.map((item) =>
            'href' in item ? (
              <Link
                key={item.label}
                href={item.href}
                className="ws-drawer__link"
                aria-current={isCurrent(path, item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ) : (
              <details key={item.label} className="ws-drawer__group">
                <summary className="ws-drawer__link">
                  {item.label}
                  <Icon name="chevron-down" size={20} />
                </summary>
                <ul>
                  {item.overview ? (
                    <li>
                      <Link
                        href={item.overview.href}
                        className="ws-drawer__sub"
                        aria-current={path === item.overview.href ? 'page' : undefined}
                      >
                        {item.overview.label}
                      </Link>
                    </li>
                  ) : (
                    item.feature && (
                      <li>
                        <Link href={item.feature.href.split('#')[0]} className="ws-drawer__sub">
                          {item.feature.eyebrow}
                        </Link>
                      </li>
                    )
                  )}
                  {item.menu.flatMap((g) =>
                    g.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="ws-drawer__sub"
                          aria-current={isCurrent(path, l.href) ? 'page' : undefined}
                        >
                          {l.label}
                        </Link>
                      </li>
                    )),
                  )}
                </ul>
              </details>
            ),
          )}
          <div className="ws-drawer__actions">
            <Cta href={actions.primary.href}>{actions.primary.label}</Cta>
            {secondaryLink('rv-btn rv-btn--l rv-btn--secondary')}
          </div>
        </nav>
      </div>
    </header>
  )
}
