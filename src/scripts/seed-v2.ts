/**
 * Loads the v2 content into Payload, overwriting the v2 fields.
 *
 *   npm run seed:v2
 *
 * Creates or updates, matched by slug: capabilities, solutions, resources,
 * the v2 fields on modules and use cases, the Header, Footer and Site
 * settings globals, the marketing pages and the docs and legal extras.
 * Running it twice gives the same result. The content and the loader live in
 * src/seed/v2; the one-time content migration uses the same loader in "fill"
 * mode, which never overwrites what an editor has written.
 *
 * Safety: it only runs against a personal database branch, which is where
 * PAYLOAD_DB_PUSH=true is set.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { loadV2Content } from '../seed/v2/load'
import { applyLaunchCleanup } from '../seed/v2/cleanup'

if (process.env.PAYLOAD_DB_PUSH !== 'true' && !process.argv.includes('--allow-shared')) {
  console.error(
    'seed:v2 only runs against a personal database branch (PAYLOAD_DB_PUSH=true in .env.local).\n' +
      'Pass --allow-shared to override. Never run it against qual or production.',
  )
  process.exit(1)
}

// `fill` here is only for testing the migration's behaviour on a personal branch.
const mode = process.argv.includes('fill') ? 'fill' : 'overwrite'

const payload = await getPayload({ config })
await loadV2Content(payload, { mode, log: (m) => console.log(m) })
// The launch clean-up runs as a migration on shared databases; run it here too so a
// personal branch matches them. `dry` lists the changes without writing.
await applyLaunchCleanup(payload, { log: (m) => console.log(m), dryRun: process.argv.includes('dry') })
console.log('seed:v2 done')
process.exit(0)
