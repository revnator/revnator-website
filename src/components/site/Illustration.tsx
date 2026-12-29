import type { Media as MediaDoc } from '@/payload-types'
import { Media } from '@/components/Media'

import { ProductView, type View } from './ProductView'

// A product screen on a marketing page, on a Lagoon-to-gold stage. When an
// application screenshot has been uploaded in Payload it is shown on the
// stage; until then a coded product view stands in. The text alternative is
// in a visually hidden caption.

type Shot = { view: View; label: string }

const MODULE: Record<string, Shot> = {
  contacts: { view: 'records', label: 'a contact record and its timeline' },
  accounts: { view: 'account', label: 'an account with its people and risk signals' },
  forms: { view: 'form', label: 'a lead capture form and what it starts' },
  outreach: { view: 'sequence', label: 'an email and WhatsApp sequence' },
  'sales-ops': { view: 'tasks', label: 'the daily task list' },
  calendar: { view: 'calendar', label: 'a booking page with meeting prep' },
  chat: { view: 'chat', label: 'a team chat linked to a deal' },
  'social-media': { view: 'social', label: 'the social publishing calendar' },
  pipeline: { view: 'pipeline', label: 'the pipeline board' },
  reports: { view: 'workspace', label: 'the revenue dashboard' },
  'revenue-intelligence': { view: 'insight', label: 'scored deals with reasons and a next action' },
  integrations: { view: 'connections', label: 'the connected systems' },
}

const CAPABILITY: Record<string, Shot> = {
  data: MODULE.contacts,
  operations: MODULE.outreach,
  analytics: MODULE.reports,
  intelligence: MODULE['revenue-intelligence'],
  integration: MODULE.integrations,
  whiteboard: { view: 'pipeline', label: 'a pipeline with custom stages' },
}

const TEAM: Record<string, Shot> = {
  marketing: MODULE.forms,
  sales: MODULE.pipeline,
  operations: MODULE.integrations,
  leadership: MODULE.reports,
}

export const shotFor = (kind: 'module' | 'capability' | 'team', slug: string): Shot =>
  ({ module: MODULE, capability: CAPABILITY, team: TEAM })[kind][slug] ?? MODULE.reports

export function Illustration({
  shot,
  screenshot,
  caption,
  className,
}: {
  shot: Shot
  /** An uploaded application screenshot. Replaces the illustration when set. */
  screenshot?: number | MediaDoc | null
  caption?: string | null
  className?: string
}): React.ReactElement {
  const img = screenshot && typeof screenshot === 'object' ? screenshot : null
  return (
    <figure className={`ws-illo${className ? ` ${className}` : ''}`}>
      {/* The Lagoon-to-gold stage holds the screen: the coded view today, the uploaded screenshot later. */}
      <div className="ws-illo__stage">
        {img ? <Media resource={img} imgClassName="ws-illo__img" /> : <ProductView view={shot.view} />}
      </div>
      {img && caption ? (
        <figcaption className="ws-illo__cap">{caption}</figcaption>
      ) : (
        <figcaption className="rv-visually-hidden">{`Revnator: ${shot.label}.`}</figcaption>
      )}
    </figure>
  )
}
