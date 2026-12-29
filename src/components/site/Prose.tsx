import type { DefaultNodeTypes, SerializedBlockNode, SerializedHeadingNode } from '@payloadcms/richtext-lexical'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { type JSXConvertersFunction, RichText } from '@payloadcms/richtext-lexical/react'

/**
 * Lexical rich text in the v2 `ws-prose` style. Top-level h2 headings get
 * stable ids so the "On this page" list can link to them.
 */

type Node = { type?: string; tag?: string; text?: string; children?: Node[] }

export type TocItem = { id: string; text: string }

const textOf = (n: Node): string => (n.text ?? '') + (n.children ?? []).map(textOf).join('')

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60) || 'section'

/** Ids for each top-level h2, keyed by node, plus the list for the TOC. */
function anchors(data: SerializedEditorState | null | undefined) {
  const ids = new WeakMap<object, string>()
  const toc: TocItem[] = []
  const used = new Set<string>()
  for (const node of (data?.root?.children ?? []) as Node[]) {
    if (node.type !== 'heading' || node.tag !== 'h2') continue
    const text = textOf(node).trim()
    if (!text) continue
    let id = slugify(text)
    while (used.has(id)) id += '-2'
    used.add(id)
    ids.set(node, id)
    toc.push({ id, text })
  }
  return { ids, toc }
}

export function tocOf(data: SerializedEditorState | null | undefined): TocItem[] {
  return anchors(data).toc
}

type Props = {
  data: SerializedEditorState | null | undefined
  className?: string
}

export function Prose({ data, className = 'ws-prose' }: Props) {
  if (!data?.root) return null
  const { ids } = anchors(data)
  const converters: JSXConvertersFunction<DefaultNodeTypes> = ({ defaultConverters }) => ({
    ...defaultConverters,
    heading: ({ node, nodesToJSX }) => {
      const n = node as SerializedHeadingNode
      const Tag = n.tag
      const id = ids.get(node) ?? (n.tag === 'h2' ? slugify(textOf(node as unknown as Node)) : undefined)
      return <Tag id={id}>{nodesToJSX({ nodes: n.children })}</Tag>
    },
    // Blocks embedded in rich text (docs use both). Without these, Lexical
    // prints "unknown node".
    blocks: {
      banner: ({ node }: { node: SerializedBlockNode }) => {
        const f = node.fields as { style?: string; content?: SerializedEditorState }
        const tone = f.style === 'warning' || f.style === 'error' ? 'warning' : 'note'
        return (
          <aside className={`ws-note ws-note--${tone}`} role="note">
            {f.content ? <RichText data={f.content} disableContainer /> : null}
          </aside>
        )
      },
      code: ({ node }: { node: SerializedBlockNode }) => {
        const f = node.fields as { code?: string; language?: string }
        return (
          <pre data-language={f.language || undefined}>
            <code>{f.code ?? ''}</code>
          </pre>
        )
      },
    },
  })
  return <RichText data={data} converters={converters} className={className} />
}
