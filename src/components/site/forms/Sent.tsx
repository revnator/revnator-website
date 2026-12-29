'use client'

import { type ReactNode, useEffect, useRef } from 'react'

import { Icon } from '../Icon'

// The confirmation that replaces a lead form. The form the visitor was in is
// gone, so focus moves to the heading: screen readers read it and keyboard
// users continue from here instead of from the top of the page.
export function Sent({ title, children }: { title: ReactNode; children?: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus()
  }, [])
  return (
    <div className="ws-sent">
      <span className="ws-sent__icon">
        <Icon name="check" size={24} />
      </span>
      <h2 className="ws-h3" ref={heading} tabIndex={-1}>
        {title}
      </h2>
      {children}
    </div>
  )
}
