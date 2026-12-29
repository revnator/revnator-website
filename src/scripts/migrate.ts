/**
 * Runs pending Payload migrations against DATABASE_URI, then checks that the database
 * schema matches the Payload config.
 *
 *   npm run migrate          run pending migrations, then check for drift
 *   npm run migrate:check    only check for drift (read-only)
 *
 * The Netlify build runs `npm run migrate` before `next build`. A failed migration or
 * any drift fails the build, so the live site stays on its previous deploy.
 *
 * Why not plain `payload migrate`:
 * - When the database has a dev-mode push marker (a payload_migrations row with
 *   batch -1), `payload migrate` asks an interactive question. In a non-interactive
 *   build that question gets no answer and the command exits with code 0 without
 *   running anything, so the deploy would continue against an unmigrated database.
 *   This script removes the marker and carries on, and the drift check catches any
 *   schema change the push made.
 * - `payload migrate` has no drift check.
 */
import { sql } from '@payloadcms/db-postgres'

// Must be set before Payload connects: it disables dev-mode schema push.
process.env.PAYLOAD_MIGRATING = 'true'

// `payload run` passes only positional arguments through, so the mode is a positional word.
const checkOnly = process.argv.slice(2).includes('check')

// stderr is written synchronously; stdout to a pipe is not, and `process.exit` can drop it.
const log = (message: string): void => {
  process.stderr.write(`[migrate] ${message}\n`)
}

type Rows = { rows: Record<string, unknown>[] }

// The Postgres adapter type is not exported from `payload`; describe the parts used here.
type PostgresAdapter = {
  drizzle: { execute: (query: unknown) => Promise<Rows> }
  migrate: () => Promise<void>
  requireDrizzleKit: () => {
    pushSchema: (
      schema: unknown,
      drizzle: unknown,
      schemaFilters?: string[],
    ) => Promise<{ statementsToExecute: string[] }>
  }
  schema: unknown
}

const describeTarget = (uri: string | undefined): string => {
  if (!uri) return '(DATABASE_URI is not set)'
  try {
    const { hostname, pathname } = new URL(uri)
    return `${hostname}${pathname}`
  } catch {
    return '(DATABASE_URI is not a valid URL)'
  }
}

/**
 * drizzle-kit 0.31 reports `SET DEFAULT <number>` on numeric columns even when the
 * database already has that default, because it compares `0` with `'0'`. Drop those
 * statements only after confirming the live default really matches.
 */
const NUMERIC_DEFAULT = /^ALTER TABLE "([^"]+)" ALTER COLUMN "([^"]+)" SET DEFAULT (-?\d+(?:\.\d+)?);$/

/**
 * Postgres cuts identifiers to 63 bytes. Payload can generate a longer index name; the
 * database then stores the shortened name, and drizzle-kit, which compares full names,
 * reports `DROP INDEX "<short>"` plus `CREATE INDEX "<long>"` on every run. Drop such a
 * pair only when the live index under the short name is on the same table and columns.
 */
const PG_MAX_IDENTIFIER = 63
const DROP_INDEX = /^DROP INDEX "([^"]+)";$/
const CREATE_INDEX = /^CREATE (UNIQUE )?INDEX "([^"]+)" ON "([^"]+)" USING (\w+) \((.+)\);$/

const removeTruncatedIndexPairs = async (
  adapter: PostgresAdapter,
  statements: string[],
): Promise<string[]> => {
  const skip = new Set<number>()
  for (const [i, statement] of statements.entries()) {
    const create = CREATE_INDEX.exec(statement.trim())
    if (!create) continue
    const [, unique, name, table, method, columns] = create
    if (name.length <= PG_MAX_IDENTIFIER) continue
    const short = name.slice(0, PG_MAX_IDENTIFIER)
    const dropAt = statements.findIndex((s) => DROP_INDEX.exec(s.trim())?.[1] === short)
    if (dropAt === -1) continue
    const { rows } = await adapter.drizzle.execute(
      sql`SELECT indexdef FROM pg_indexes
          WHERE schemaname = 'public' AND indexname = ${short} AND tablename = ${table}`,
    )
    const live = rows[0]?.indexdef
    const expected =
      `CREATE ${unique ?? ''}INDEX ${short} ON public.${table} USING ${method} (${columns.replace(/"/g, '')})`
    if (typeof live === 'string' && live === expected) {
      skip.add(i)
      skip.add(dropAt)
    }
  }
  return statements.filter((_, i) => !skip.has(i))
}

const removeFalsePositives = async (
  adapter: PostgresAdapter,
  input: string[],
): Promise<string[]> => {
  const statements = await removeTruncatedIndexPairs(adapter, input)
  const real: string[] = []
  for (const statement of statements) {
    const match = NUMERIC_DEFAULT.exec(statement.trim())
    if (match) {
      const [, table, column, value] = match
      const { rows } = await adapter.drizzle.execute(
        sql`SELECT column_default FROM information_schema.columns
            WHERE table_schema = 'public' AND table_name = ${table} AND column_name = ${column}`,
      )
      const current = rows[0]?.column_default
      if (typeof current === 'string' && Number(current.replace(/::\w+$/, '')) === Number(value)) {
        continue
      }
    }
    real.push(statement)
  }
  return real
}

const main = async (): Promise<void> => {
  const { default: payload } = await import('payload')
  const { default: config } = await import('../payload.config')

  log(`Target database: ${describeTarget(process.env.DATABASE_URI)}`)
  await payload.init({ config, disableOnInit: true })
  const adapter = payload.db as unknown as PostgresAdapter

  try {
    if (!checkOnly) {
      const table = await adapter.drizzle.execute(
        sql`SELECT to_regclass('"public"."payload_migrations"') AS t`,
      )
      if (table.rows[0]?.t) {
        const removed = await adapter.drizzle.execute(
          sql`DELETE FROM "payload_migrations" WHERE "batch" = -1 RETURNING "id"`,
        )
        if (removed.rows.length) {
          log(
            'Removed the dev-mode schema push marker. Payload pushed schema changes to this ' +
              'database directly at some point; the drift check below shows whether it still ' +
              'differs from the config.',
          )
        }
      }
      // Runs each pending migration in its own transaction; exits with code 1 on failure.
      await adapter.migrate()
    }

    // Read-only: computes what would be needed to match the config, applies nothing.
    const { pushSchema } = adapter.requireDrizzleKit()
    const { statementsToExecute } = await pushSchema(adapter.schema, adapter.drizzle, ['public'])
    const drift = await removeFalsePositives(adapter, statementsToExecute)

    if (drift.length) {
      log(
        `Schema drift: the database differs from the Payload config. ` +
          `${drift.length} statement(s) would be needed to match it:\n` +
          drift.map((s) => `  ${s}`).join('\n') +
          '\nCreate a migration with `npm run payload migrate:create <name>` and commit it.',
      )
      process.exitCode = 1
    } else {
      log('Schema matches the Payload config.')
    }
  } finally {
    await payload.destroy()
  }
}

// Top-level await: `payload run` calls process.exit(0) as soon as this module has
// loaded, so the work has to finish during loading.
try {
  await main()
} catch (err) {
  log(`Failed: ${err instanceof Error ? (err.stack ?? err.message) : String(err)}`)
  process.exit(1)
}
if (process.exitCode) process.exit(process.exitCode)
