import { Fragment, type ReactNode } from 'react'

/**
 * A line of editor text with links in place of its placeholders: {email}
 * becomes a mailto link, and {support} the node passed in. Other text stays
 * as typed.
 */
export function HelpLine({ text, email, support }: { text: string; email: string; support?: ReactNode }) {
  const nodes: Record<string, ReactNode> = {
    email: <a href={`mailto:${email}`}>{email}</a>,
    ...(support ? { support } : {}),
  }
  const parts = text.split(/(\{(?:email|support)\})/g)
  return (
    <>
      {parts.map((part, i) => {
        const key = /^\{(\w+)\}$/.exec(part)?.[1]
        return <Fragment key={i}>{key && nodes[key] ? nodes[key] : part}</Fragment>
      })}
    </>
  )
}
