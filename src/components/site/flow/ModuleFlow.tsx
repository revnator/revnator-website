import type { Module } from '@/payload-types'
import { isFlowNode, MODULE_FLOW, type FlowNodeKey } from '@/lib/v2/flow'
import { getFlowText } from '@/lib/v2/site'
import { FlowDiagram, flowLabel } from './FlowDiagram'

// The module page explainer: the same revenue flow as the home page, static,
// with this module's steps highlighted. The module's application screen (or
// its illustration) sits in the page hero. The diagram's words come from
// Settings → Site settings → Diagrams; the heading and default caption from
// the module's Headings tab.

const focusFor = (m: Module): FlowNodeKey[] => {
  const picked = (m.explainer?.nodes ?? []).filter(isFlowNode)
  return picked.length ? picked : (MODULE_FLOW[m.slug] ?? [])
}

const list = (names: string[]): string =>
  names.length <= 1 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`

type Props = {
  module: Module
  /** Heading and default captions, with {name} already filled. */
  title: string
  captionOne: string
  captionMany: string
}

export async function ModuleFlow({ module: m, title, captionOne, captionMany }: Props): Promise<React.ReactElement> {
  const text = await getFlowText()
  const focus = focusFor(m)
  const steps = list(focus.map((k) => flowLabel(text, k).toLowerCase()))
  const caption = m.explainer?.caption || (focus.length ? (focus.length > 1 ? captionMany : captionOne) : null)

  return (
    <section className="ws-section" aria-labelledby="flow-title">
      <div className="ws-wrap">
        <div className="ws-head ws-head--split">
          <h2 id="flow-title" className="ws-h2">
            {title}
          </h2>
          {caption && <p className="ws-lead">{caption}</p>}
        </div>
        <figure>
          <FlowDiagram focus={focus} tone="on-light" text={text} />
          <figcaption className="rv-visually-hidden">
            The revenue flow: capture, contacts and accounts, outreach, scheduling and pipeline, with reports, integration and intelligence
            across it. {steps ? `Highlighted: ${steps}.` : ''}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
