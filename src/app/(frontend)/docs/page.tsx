import type { Metadata } from 'next'

import { pageMetadata } from '@/lib/v2/seo'
import Link from 'next/link'

import { DocsNav } from '@/components/site/docs/DocsNav'
import { HelpLine } from '@/components/site/docs/HelpLine'
import { Icon } from '@/components/site/Icon'
import { Unavailable } from '@/components/site/pages/BlockPage'
import { getDocsTree, sectionIcon } from '@/lib/v2/docs'
import { getDocsText } from '@/lib/v2/blogDocsText'
import { getSiteEmails } from '@/lib/v2/site'
import { fill } from '@/lib/v2/siteText'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

// Static + ISR. Editing a doc page or section clears its tags.
export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getDocsText()
  return pageMetadata({ title: seo.title, description: seo.description, path: '/docs' })
}

export default async function DocsHome() {
  let tree: Awaited<ReturnType<typeof getDocsTree>>
  try {
    tree = await getDocsTree()
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to render the docs home:', error)
    return <Unavailable />
  }
  const [{ support }, { text: t }] = await Promise.all([getSiteEmails(), getDocsText()])
  const guides = tree.reduce((n, s) => n + s.pages.length, 0)
  // Pages marked "Start here" on their Navigation tab, in reading order.
  const start = tree.flatMap((s) => s.pages.filter((p) => p.startHere)).slice(0, 3)

  return (
    <div className="ws-wrap ws-docs">
      <DocsNav tree={tree} labels={{ home: t.navHome, fold: t.navFold }} />
      <div className="ws-docs__main">
        <header className="ws-docs__head">
          <p className="ws-eyebrow">{t.eyebrow}</p>
          <h1 className="ws-h1">{t.title}</h1>
          <p className="ws-lead">
            {t.lead} {fill(t.countText, { guides: String(guides), topics: String(tree.length) })}
          </p>
        </header>

        {start.length > 0 && (
          <section aria-labelledby="start-title">
            <h2 id="start-title" className="ws-h3">
              {t.startTitle}
            </h2>
            <ul className="ws-cells ws-cols-3 ws-others ws-docs__start">
              {start.map((p) => (
                <li key={p.id}>
                  <Link href={p.href} className="ws-team">
                    <span className="ws-team__icon">
                      <Icon name={sectionIcon(p.section)} size={24} />
                    </span>
                    <h3 className="ws-h4">{p.title}</h3>
                    {p.summary && <p className="ws-small">{p.summary}</p>}
                    <span className="ws-more">
                      {t.readLabel} <Icon name="arrow-right" size={16} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="topics-title">
          <h2 id="topics-title" className="ws-h3">
            {t.topicsTitle}
          </h2>
          <ul className="ws-doctopics">
            {tree.map((s) => (
              <li key={s.id} id={s.slug}>
                <div className="ws-doctopics__head">
                  <span className="ws-res__icon">
                    <Icon name={sectionIcon(s)} size={16} />
                  </span>
                  <h3 className="ws-h4">{s.title}</h3>
                </div>
                {s.summary && <p className="ws-small">{s.summary}</p>}
                <ul>
                  {s.pages.map((p) => (
                    <li key={p.id}>
                      <Link href={p.href}>{p.title}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <p className="ws-small ws-docs__help">
          <HelpLine
            text={t.homeHelp}
            email={support}
            support={<Link href={t.supportHref}>{t.supportLabel}</Link>}
          />
        </p>
      </div>
    </div>
  )
}
