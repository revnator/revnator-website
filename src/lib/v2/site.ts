import { getCachedGlobal } from '@/utilities/getGlobals'

/** Contact addresses from Settings → Site settings, with the v2 defaults. */
export async function getSiteEmails(): Promise<{ support: string; contact: string }> {
  try {
    const s = await getCachedGlobal('site-settings')()
    return {
      support: s.supportEmail || 'support@revnator.com',
      contact: s.contactEmail || 'sales@revnator.com',
    }
  } catch {
    return { support: 'support@revnator.com', contact: 'sales@revnator.com' }
  }
}
