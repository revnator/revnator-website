import type { Module } from '@/payload-types'
import { flowNode, isFlowNode, MODULE_FLOW, type FlowNodeKey } from '@/lib/v2/flow'
import { FlowDiagram } from './FlowDiagram'

// The module page explainer: the same revenue flow as the home page, static,
// with this module's steps highlighted. The module's application screen (or
// its illustration) sits in the page hero.

const focusFor = (m: Module): FlowNodeKey[] => {
  const picked = (m.explainer?.nodes ?? []).filter(isFlowNode)
  return picked.length ? picked : (MODULE_FLOW[m.slug] ?? [])
}

const list = (names: string[]): string =>
  names.length <= 1 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

export function ModuleFlow({ module: m, name }: { module: Module; name: string }): React.ReactElement {
  const focus = focusFor(m)
  const steps = list(focus.map((k) => flowNode(k).label.toLowerCase()))
  const caption =
    m.explainer?.caption ||
    (focus.length
      ? `The highlighted ${focus.length > 1 ? 'steps run' : 'step runs'} in ${name}. Every other step works on the same records.`
      : null)

  return (
    <section className="ws-section" aria-labelledby="flow-title">
      <div className="ws-wrap">
        <div className="ws-head ws-head--split">
          <h2 id="flow-title" className="ws-h2">
            Where {name.toLowerCase()} fits
          </h2>
          {caption && <p className="ws-lead">{caption}</p>}
        </div>
        <figure>
          <FlowDiagram focus={focus} tone="on-light" />
          <figcaption className="rv-visually-hidden">
            The revenue flow: capture, contacts and accounts, outreach, scheduling and pipeline, with reports, integration and intelligence
            across it. {steps ? `Highlighted: ${steps}.` : ''}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
