'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Marks decorative art ([data-art]) as seen when it first scrolls into view,
// so the stepped columns grow from their base once. Only decoration waits for
// this; text and controls are always visible. Without JavaScript the .js class
// is never set and the art shows in its final state.
export function ArtObserver() {
  const path = usePathname()
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-art]:not([data-seen])')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-seen', ''))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-seen', '')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.2 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [path])
  return null
}
