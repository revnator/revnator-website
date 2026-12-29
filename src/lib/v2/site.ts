import type { SiteSetting } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

import { blockText, type BlockText } from './blockText'
import { SITE_TEXT, type SiteText, withDefaults } from './siteText'

const DEFAULT_EMAILS = { support: 'support@revnator.com', contact: 'sales@revnator.com' }

async function readSettings(): Promise<SiteSetting | null> {
  try {
    return await getCachedGlobal('site-settings')()
  } catch (error) {
    rethrowRenderError(error)
    return null
  }
}

/** Contact addresses from Settings → Site settings, with the v2 defaults. */
export async function getSiteEmails(): Promise<{ support: string; contact: string }> {
  const s = await readSettings()
  return {
    support: s?.supportEmail || DEFAULT_EMAILS.support,
    contact: s?.contactEmail || DEFAULT_EMAILS.contact,
  }
}

// Payload stores a list of strings as rows of { text }.
const texts = (rows?: { text?: string | null }[] | null): string[] =>
  (rows ?? []).map((r) => r.text?.trim() ?? '').filter(Boolean)

/**
 * The closing, form and error page text from Settings → Site settings, with
 * every empty field filled from SITE_TEXT.
 */
export async function getSiteText(): Promise<SiteText> {
  const s = await readSettings()
  if (!s) return SITE_TEXT
  const ft = s.formText
  return {
    closing: withDefaults(SITE_TEXT.closing, { ...s.closing, steps: texts(s.closing?.steps) }),
    forms: withDefaults(SITE_TEXT.forms, {
      labels: ft?.labels,
      messages: ft?.messages,
      contact: { ...ft?.contact, teams: texts(ft?.contact?.teams) },
      resource: { ...ft?.resource, teamSizes: texts(ft?.resource?.teamSizes) },
      signup: ft?.signup,
    }),
    errors: withDefaults(SITE_TEXT.errors, {
      notFound: {
        ...s.notFound,
        links: (s.notFound?.links ?? []).map((l) => ({ label: l.label, href: l.href, text: l.text ?? '' })),
      },
      error: { ...s.errorPage, supportEmail: s.supportEmail },
    }),
  }
}


/** The revenue flow diagram's text (Site settings → Diagrams), with defaults. */
export async function getFlowText(): Promise<BlockText['revenueFlow']> {
  const s = await readSettings()
  return blockText('revenueFlow', s?.revenueFlow)
}
