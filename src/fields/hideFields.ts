import type { Field, Tab } from 'payload'

/**
 * Keeps old fields in the schema (so their columns and data stay) while
 * hiding them from editors. Validation is removed too, so a hidden required
 * field can never block a save.
 */
export function hideFields(tabs: Tab[], keep: string[] = []): Field[] {
  return tabs
    .flatMap((tab) => tab.fields)
    .filter((f) => !('name' in f) || !keep.includes(f.name))
    .map((f) => relax(f, true))
}

function relax(field: Field, top = false): Field {
  const f = { ...field } as Field & {
    required?: boolean
    minRows?: number
    fields?: Field[]
    admin?: Record<string, unknown>
  }
  delete f.required
  delete f.minRows
  if (top) f.admin = { ...f.admin, hidden: true, condition: undefined }
  if (Array.isArray(f.fields)) f.fields = f.fields.map((c) => relax(c))
  return f as Field
}
