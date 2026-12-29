/**
 * The launch clean-up (src/seed/v2/cleanup.ts) outside a migration.
 *
 *   npm run cleanup:check                     # read-only: lists what would change
 *   CLEANUP_WRITE=1 npm run cleanup:check     # writes; personal branch only
 *
 * Point DATABASE_URI at the database to check. The read-only mode is safe on
 * shared branches: it only reads, and schema push stays off unless
 * PAYLOAD_DB_PUSH=true. Writing needs PAYLOAD_DB_PUSH=true, the marker of a
 * personal branch; shared branches get the clean-up through the migration.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { applyLaunchCleanup } from '../seed/v2/cleanup'

const write = process.env.CLEANUP_WRITE === '1'
if (write && process.env.PAYLOAD_DB_PUSH !== 'true') {
  console.error('CLEANUP_WRITE=1 only runs against a personal database branch (PAYLOAD_DB_PUSH=true).')
  process.exit(1)
}

const payload = await getPayload({ config })
await applyLaunchCleanup(payload, { dryRun: !write, log: (m) => console.log(m) })
console.log(write ? 'cleanup done' : 'cleanup:check done (nothing written)')
process.exit(0)
