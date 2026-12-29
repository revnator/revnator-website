import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { applyLaunchCleanup } from '../seed/v2/cleanup'

// Data only: the launch clean-up in src/seed/v2/cleanup.ts.
// - Modules take their v2 names, order and SEO text; use cases the v2 order.
// - Blog posts and doc pages lose "Sales OS", Revnator's "AI SDR", "free trial"
//   and "start free", and use the v2 module names.
// - Unverified figures come out of blog posts, doc pages and research findings.
//   Two posts built on cost estimates go back to draft.
// Each rule only changes text that still holds the old wording, so a second
// run changes nothing. Like the v2 content load before it, it writes through
// the Local API and must run against a schema that matches today's config.

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const { totalDocs } = await payload.count({ collection: 'modules', req })
  if (!totalDocs) {
    payload.logger.info('launch_content_cleanup: no modules in this database. Skipped.')
    return
  }
  await applyLaunchCleanup(payload, { req, log: (m) => payload.logger.info(`launch_content_cleanup: ${m}`) })
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('launch_content_cleanup: down does nothing; the rewritten text stays.')
}
