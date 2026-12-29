import type { Metadata } from 'next'

import { DESCRIPTION_MIN, NOT_FOUND_METADATA, pageMetadata, richTextLead } from '@/lib/v2/seo'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

import { formatDate } from '@/components/site/blog/PostCard'
import { DocsNav } from '@/components/site/docs/DocsNav'
import { HelpLine } from '@/components/site/docs/HelpLine'
import { Icon } from '@/components/site/Icon'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { Prose, tocOf } from '@/components/site/Prose'
import { getDocPage, getDocsTree, neighbours } from '@/lib/v2/docs'
import { getDocsText } from '@/lib/v2/blogDocsText'
import { getSiteEmails } from '@/lib/v2/site'
import type { DocPage } from '@/payload-types'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

export const revalidate = 3600

// Pages render on first request and are then cached (ISR).
export async function generateStaticParams() {
  return []
}

type Params = { params: Promise<{ slug: string[] }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  try {
    const { slug } = await params
    if (slug.length !== 2) return NOT_FOUND_METADATA
    const page = await getDocPage(slug[0], slug[1])
    if (!page) return NOT_FOUND_METADATA
    const section = typeof page.section === 'object' ? page.section : null
    const lead = richTextLead(page.body)
    return pageMetadata({
      title: page.meta?.title || (section ? `${page.title} · ${section.title}` : page.title),
      description:
        page.meta?.description ||
        (lead && lead.length >= DESCRIPTION_MIN ? lead : null) ||
        `${page.title} in the Revnator documentation${section ? `, ${section.title}` : ''}: ${lead ?? 'a step-by-step guide.'}`,
      path: `/docs/${slug[0]}/${slug[1]}`,
    })
  } catch {
    return {}
  }
}

export default async function DocsPage({ params }: Params) {
  const { slug } = await params
  if (slug.length > 2) notFound()

  let tree: Awaited<ReturnType<typeof getDocsTree>>
  let page: DocPage | null = null
  try {
    tree = await getDocsTree()
    if (slug.length === 2) page = await getDocPage(slug[0], slug[1])
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render a doc page:', error)
    return <Unavailable />
  }

  // /docs/<section> opens the section's first page.
  if (slug.length === 1) {
    const first = tree.find((s) => s.slug === slug[0])?.pages[0]
    if (!first) notFound()
    redirect(first.href)
  }
  if (!page) notFound()

  const section = tree.find((s) => s.slug === slug[0])
  const toc = tocOf(page.body)
  const { prev, next } = neighbours(page, tree)
  const [{ support }, { text: t }] = await Promise.all([getSiteEmails(), getDocsText()])

  return (
    <div className="ws-wrap ws-docs ws-docs--page">
      <DocsNav tree={tree} current={page.id} labels={{ home: t.navHome, fold: t.navFold }} />
      <article className="ws-docs__main">
        <header className="ws-docs__head">
          <nav className="ws-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/docs">{t.crumbLabel}</Link>
              </li>
              {section && (
                <li>
                  <Link href={`/docs#${section.slug}`}>{section.title}</Link>
                </li>
              )}
            </ol>
          </nav>
          <h1 className="ws-h1">{page.title}</h1>
          {page.lastUpdated && (
            <p className="ws-small ws-docs__date">
              {t.updatedLabel} <time dateTime={page.lastUpdated}>{formatDate(page.lastUpdated)}</time>
            </p>
          )}
        </header>
        <Prose data={page.body} className="ws-prose ws-prose--docs" />
        <nav className="ws-pager" aria-label="Previous and next page">
          {prev ? (
            <Link href={prev.href} className="ws-pager__link" rel="prev">
              <span className="ws-pager__dir">
                <Icon name="arrow-right" size={16} className="ws-flip" /> {t.prevLabel}
              </span>
              <span className="ws-pager__title">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={next.href} className="ws-pager__link ws-pager__link--next" rel="next">
              <span className="ws-pager__dir">
                {t.nextLabel} <Icon name="arrow-right" size={16} />
              </span>
              <span className="ws-pager__title">{next.title}</span>
            </Link>
          )}
        </nav>
        <p className="ws-small ws-docs__help">
          <HelpLine text={t.pageHelp} email={support} />
        </p>
      </article>
      {toc.length > 1 && (
        <aside className="ws-toc ws-docs__toc" aria-labelledby="toc-title">
          <p id="toc-title" className="ws-eyebrow">
            {t.tocLabel}
          </p>
          <ol>
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.text}</a>
              </li>
            ))}
          </ol>
        </aside>
      )}
    </div>
  )
}
