/**
 * Editorial pass over the long-form content the v1 seeds loaded: blog posts,
 * doc sections, doc pages and news articles. The rules are in
 * src/seed/v2/editorial.ts; the launch migration
 * (20261229_120000_launch_content_cleanup) applies the same pass to dev, qual
 * and production.
 *
 *   npm run editorial:v2                      # dry run: prints what would change
 *   EDITORIAL_WRITE=1 npm run editorial:v2    # writes the changes
 *   EDITORIAL_VERBOSE=1 npm run editorial:v2  # lists every changed field
 *
 * It matches on text, so it can be run more than once. Personal branch only.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { EDITORIAL_COLLECTIONS, TO_DRAFT, fixDoc } from '../seed/v2/editorial'
import { EXACT, matched } from './positioning-text'

if (process.env.PAYLOAD_DB_PUSH !== 'true') {
  console.error('editorial:v2 only runs against a personal database branch (PAYLOAD_DB_PUSH=true in .env.local).')
  process.exit(1)
}

// Flags come from the environment: `payload run` does not pass arguments on.
const WRITE = process.env.EDITORIAL_WRITE === '1'
const VERBOSE = process.env.EDITORIAL_VERBOSE === '1'

/** Changed rich-text strings, listed in verbose mode. */
const samples: string[] = []
const onText = (a: string, b: string, heading: boolean) => {
  if (!VERBOSE) return
  // Show the text around the first difference, not the start of the paragraph.
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  const from = Math.max(0, i - 40)
  samples.push(`    ${heading ? 'h' : 'p'}: "…${a.slice(from, i + 110)}" → "…${b.slice(from, i + 150)}"`)
}

const preview = (v: unknown) => (typeof v === 'string' ? v : JSON.stringify(v)).slice(0, 110)

async function run(): Promise<void> {
  const payload = await getPayload({ config })
  let total = 0

  for (const collection of EDITORIAL_COLLECTIONS) {
    const { docs } = await payload.find({ collection, limit: 1000, depth: 0, pagination: false, overrideAccess: true })
    let changed = 0
    for (const raw of docs) {
      const doc = raw as unknown as Record<string, unknown>
      const data = fixDoc(doc, collection, undefined, onText)
      const draft = TO_DRAFT[collection]?.includes(String(doc.slug)) && doc.status === 'published'
      if (draft) data.status = 'draft'
      if (!Object.keys(data).length) continue
      changed++
      if (VERBOSE || changed <= 4 || draft) {
        for (const k of Object.keys(data)) {
          if (k === 'body' || k === 'content' || k === 'meta') continue
          console.log(`  ${collection}/${doc.slug} ${k}: "${preview(doc[k])}" → "${preview(data[k])}"`)
        }
      }
      if (WRITE) {
        await payload.update({
          collection,
          id: doc.id as number,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any -- generic patch across four collections
          data: data as any,
          overrideAccess: true,
          context: { disableRevalidate: true },
        })
      }
    }
    if (VERBOSE) console.log(samples.splice(0).join('\n'))
    console.log(`${collection}: ${changed} of ${docs.length} documents ${WRITE ? 'updated' : 'would change'}`)
    total += changed
  }
  // An exact replacement that found nothing is either done already or its
  // text is split across formatting; the second case needs a look.
  const unmatched = EXACT.map(([from]) => from).filter((from) => !matched.has(from))
  if (VERBOSE && unmatched.length) console.log(`Exact replacements with no match (${unmatched.length}):\n${unmatched.map((u) => `  - ${u.slice(0, 100)}`).join('\n')}`)
  console.log(WRITE ? `Done: ${total} documents updated.` : `Dry run: ${total} documents would change. Set EDITORIAL_WRITE=1 to apply.`)
  process.exit(0)
}

// Top-level await: payload run exits as soon as the module has loaded.
await run()
