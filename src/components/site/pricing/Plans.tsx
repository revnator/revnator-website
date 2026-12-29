'use client'

import { useState } from 'react'

import type { BlockText } from '@/lib/v2/blockText'
import { fill } from '@/lib/v2/siteText'

import { Cta } from '../Cta'
import { Icon } from '../Icon'

export type Plan = {
  name: string
  monthly: number | null
  featured: boolean
  blurb?: string | null
  users?: string | null
  features: string[]
  cta?: { label: string; href: string } | null
}

// Plan cards with a monthly / annual switch, ported from v2. The plans come
// from the Pricing plans block in Payload. Without JavaScript the monthly
// prices show and the switch does nothing harmful.
export function Plans({
  plans,
  annualDiscount,
  text: t,
  heading: H = 'h3',
}: {
  plans: Plan[]
  annualDiscount: number
  text: BlockText['pricingPlans']
  /** The plan name's heading level, one below the section title. */
  heading?: 'h2' | 'h3'
}) {
  const [annual, setAnnual] = useState(false)
  const rate = Math.max(0, Math.min(90, annualDiscount)) / 100
  const price = (m: number) => (annual ? Math.round(m * (1 - rate)) : m)
  return (
    <>
      {rate > 0 && (
        <div className="ws-billing">
          <div className="rv-btn-group rv-btn-group--select" role="group" aria-label="Billing period">
            <button
              type="button"
              className="rv-btn rv-btn--neutral"
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
            >
              {t.monthly}
            </button>
            <button
              type="button"
              className="rv-btn rv-btn--neutral"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
            >
              {t.annual}
            </button>
          </div>
          <span className="rv-tag rv-tag--brand">{fill(t.annualSaves, { percent: String(Math.round(rate * 100)) })}</span>
        </div>
      )}
      <ul className="ws-plans">
        {plans.map((p) => (
          <li key={p.name} className={`ws-plan${p.featured ? ' ws-plan--featured' : ''}`}>
            <div className="ws-plan__head">
              <H className="ws-h3">{p.name}</H>
            </div>
            {p.blurb && <p className="ws-small">{p.blurb}</p>}
            <p className="ws-plan__price" aria-live="polite">
              {p.monthly === null ? (
                <>
                  <span className="ws-plan__amount">{t.freePrice}</span>
                  <span className="ws-small">{t.freeNote}</span>
                </>
              ) : (
                <>
                  <span className="ws-plan__amount">
                    {t.currency}
                    {price(p.monthly)}
                  </span>
                  <span className="ws-small">
                    {t.perUser}
                    {annual ? t.billedYearly : ''}
                  </span>
                </>
              )}
            </p>
            {p.users && <p className="ws-plan__users">{p.users}</p>}
            {p.cta?.href && (
              <Cta href={p.cta.href} kind={p.featured ? 'primary' : 'secondary'} size="m" className="ws-plan__cta">
                {p.cta.label}
              </Cta>
            )}
            <ul className="ws-plan__features">
              {p.features.map((f) => (
                <li key={f}>
                  <Icon name="check" size={16} />
                  {f}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  )
}
