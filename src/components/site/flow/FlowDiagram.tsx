import { FLOW_NODES, type FlowNodeKey } from '@/lib/v2/flow'
import { Icon } from '../Icon'
import { Logo } from '../Logo'

// The revenue flow from the founder's notebook (design system .shots/pdf/p09),
// drawn as square boxes and right-angled hairlines. Four lanes run left to
// right inside the platform; reports read all of them; integration feeds the
// platform from below; intelligence reads the platform and the result is
// revenue. Styles: sections.css "Revenue flow".
//
// Markup only, no state: module pages pass `focus` and leave everything else
// muted. `stage` (step-by-step reveal) is kept for a future animated use.

type Lane = { key: string; label: string; stage: number; nodes: FlowNodeKey[] }

export const LANES: Lane[] = [
  { key: 'capture', label: 'Capture', stage: 0, nodes: ['social', 'forms', 'own-data'] },
  { key: 'records', label: 'Records', stage: 1, nodes: ['contacts', 'accounts'] },
  { key: 'outreach', label: 'Outreach', stage: 2, nodes: ['email', 'whatsapp'] },
  { key: 'close', label: 'Close', stage: 3, nodes: ['scheduling', 'pipeline'] },
]

/** The stage at which the nodes outside the lanes light up. */
const STAGE_OF: Partial<Record<FlowNodeKey, number>> = { integration: 0, reports: 3, intelligence: 4 }
export const FLOW_STAGES = 5

/** One record moving through the flow; the detail shows once its node lights. */
const DETAIL: Partial<Record<FlowNodeKey, string>> = {
  social: 'Webinar post',
  forms: 'Priya Raman',
  'own-data': 'CSV import',
  contacts: 'Lead score 82',
  accounts: 'Northwind Logistics',
  email: 'Step 2 sent',
  whatsapp: 'Replied',
  scheduling: 'Thu 10:00 booked',
  pipeline: '$48,000 · Proposal',
}

const node = (key: FlowNodeKey) => FLOW_NODES.find((n) => n.key === key)!

type Props = {
  /** Home: how far the story has played (FLOW_STAGES = finished). Omit for a static diagram. */
  stage?: number
  /** Module pages: the steps this module handles. Others are muted. */
  focus?: FlowNodeKey[]
  tone?: 'on-dark' | 'on-light'
}

export function FlowDiagram({ stage, focus, tone = 'on-dark' }: Props) {
  const playing = stage !== undefined
  const at = (s: number) => !playing || s <= stage
  const isFocus = (k: FlowNodeKey) => (focus ? focus.includes(k) || undefined : undefined)
  const state = (k: FlowNodeKey, s: number) => ({
    'data-on': at(s) || undefined,
    'data-now': (playing && s === stage) || undefined,
    'data-focus': isFocus(k),
  })
  const muted = focus && focus.length > 0 ? true : undefined
  const intel = STAGE_OF.intelligence!

  return (
    <div className={`ws-flow ws-flow--${tone}`} data-muted={muted} aria-hidden="true">
      <div className="ws-flow__platform">
        <div className="ws-flow__head">
          <Logo kind="symbol" height={20} label={null} />
          <span className="ws-flow__name">Revnator platform</span>
          <span className="ws-flow__sub">One record from first touch to revenue</span>
        </div>

        <ol className="ws-flow__lanes">
          {LANES.map((lane) => (
            <li key={lane.key} className="ws-flow__lane" data-on={at(lane.stage) || undefined}>
              <p className="ws-flow__label">{lane.label}</p>
              <ul className="ws-flow__nodes">
                {lane.nodes.map((k, i) => {
                  const n = node(k)
                  return (
                    <li key={k} className="ws-flow__node" data-own={k === 'own-data' || undefined} {...state(k, lane.stage)}>
                      {/* The wire from the previous lane meets the middle of this lane's first box. */}
                      {i === 0 && <span className="ws-flow__wire" />}
                      <span className="ws-flow__node-name">
                        <Icon name={n.icon} size={16} />
                        {n.label}
                      </span>
                      {playing && DETAIL[k] && <span className="ws-flow__detail">{DETAIL[k]}</span>}
                    </li>
                  )
                })}
              </ul>
              {/* Each lane drops a line from its last box into Reports. */}
              <span className="ws-flow__drop" />
            </li>
          ))}
        </ol>

        <div className="ws-flow__node ws-flow__reports" {...state('reports', STAGE_OF.reports!)}>
          <span className="ws-flow__node-name">
            <Icon name="reports" size={16} />
            Reports
          </span>
          <span className="ws-flow__reports-text">Read every step, live{playing ? ' · Forecast $1.42M' : ''}</span>
        </div>
      </div>

      <div className="ws-flow__base">
        <div className="ws-flow__node ws-flow__side" {...state('integration', STAGE_OF.integration!)}>
          <span className="ws-flow__up" />
          <span className="ws-flow__node-name">
            <Icon name="plug" size={16} />
            Integration and extensibility
          </span>
          <span className="ws-flow__side-text">Your systems in, through the API and webhooks.</span>
        </div>
        <div className="ws-flow__node ws-flow__side ws-flow__intel" {...state('intelligence', intel)}>
          <span className="ws-flow__up ws-flow__up--both" />
          <span className="ws-flow__node-name">
            <Icon name="ai" size={16} />
            Intelligence
          </span>
          <span className="ws-flow__side-text">Reads the data, the work, the patterns and the context. Names the next step and acts within your rules.</span>
        </div>
      </div>

      <p className="ws-flow__result" data-on={at(intel) || undefined}>
        <Icon name="accelerate" size={20} />
        <span>
          <strong>Revenue</strong>
          <span className="ws-flow__result-sep"> · </span>
          <span className="ws-flow__result-gold">autonomous, accelerated, amplified</span>
        </span>
      </p>
    </div>
  )
}
