import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { loadV2Content } from '../seed/v2/load'

// Data only: loads the v2 content into a database that has the v1 content
// (dev, qual and production). It fills gaps and never overwrites what an
// editor has written:
// - Capabilities, solutions, resources and the v2 marketing pages are
//   created when their slug doesn't exist.
// - On existing documents and globals, a field is written only when it is
//   empty or still holds v1 wording the positioning rules out ("B2B Sales OS",
//   "AI SDR", "free trial", the "Revnato" site name). See src/seed/v2/load.ts.
// - The v1 "Log in" button and the v1 footer columns are replaced as a whole.
// Every field it keeps although v2 differs is logged in the build output.
//
// It writes through the Payload Local API, which uses the current config. Two
// consequences:
// - On an empty database (CI's fresh-database job, a new branch) it does
//   nothing: there is no v1 content to complete, and `npm run seed:v2` is the
//   tool for empty personal branches.
// - It must run against a schema that matches today's config. Promote it to
//   production before committing another schema migration after it, or a
//   database that is several migrations behind would run it against an older
//   schema. If that happens the migration fails and rolls back, and the deploy
//   stops; nothing is half-written.

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const { totalDocs } = await payload.count({ collection: 'modules', req })
  if (!totalDocs) {
    payload.logger.info('load_v2_content: no modules in this database, nothing to complete. Skipped.')
    return
  }
  await loadV2Content(payload, { mode: 'fill', req, log: (m) => payload.logger.info(`load_v2_content: ${m}`) })
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Content stays: removing it would delete pages editors may since have changed.
  payload.logger.info('load_v2_content: down does nothing; the v2 content stays.')
}
