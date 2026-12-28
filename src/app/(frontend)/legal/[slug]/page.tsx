import type { Metadata } from 'next'

import { NOT_FOUND_METADATA, pageMetadata } from '@/lib/v2/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { formatDate } from '@/components/site/blog/PostCard'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { Prose } from '@/components/site/Prose'
import { getLegalDoc, getLegalDocs } from '@/lib/v2/legal'
import type { LegalDocument } from '@/payload-types'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

export const revalidate = 3600

// Documents render on first request and are then cached (ISR).
export async function generateStaticParams() {
  return []
}

type Params = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  try {
    const { slug } = await params
    const d = await getLegalDoc(slug)
    if (!d) return NOT_FOUND_METADATA
    return pageMetadata({
      title: d.meta?.title || d.title,
      description: d.meta?.description || d.description,
      path: `/legal/${d.slug}`,
    })
  } catch {
    return {}
  }
}

// Legal text is written and owned by whoever signs off the policies; this
// page only lays it out.
export default async function LegalDocPage({ params }: Params) {
  const { slug } = await params
  let doc: LegalDocument | null
  let all: Awaited<ReturnType<typeof getLegalDocs>>
  try {
    ;[doc, all] = await Promise.all([getLegalDoc(slug), getLegalDocs()])
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render a legal document:', error)
    return <Unavailable />
  }
  if (!doc) notFound()

  return (
    <div className="ws-section">
      <div className="ws-wrap ws-legal">
        <nav className="ws-legal__nav" aria-label="Legal">
          <p className="ws-eyebrow">
            <Link href="/legal">Legal</Link>
          </p>
          <ul>
            {all.map((x) => (
              <li key={x.slug}>
                <Link href={`/legal/${x.slug}`} aria-current={x.slug === doc.slug ? 'page' : undefined}>
                  {x.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <article>
          <h1 className="ws-h1">{doc.title}</h1>
          {doc.lastUpdated && (
            <p className="ws-small ws-legal__date">
              Last updated <time dateTime={doc.lastUpdated}>{formatDate(doc.lastUpdated)}</time>
            </p>
          )}
          <Prose data={doc.body} />
        </article>
      </div>
    </div>
  )
}
