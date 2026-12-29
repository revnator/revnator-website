import type { Page } from '@/payload-types'

// The starting content for pages that must exist for the site to work: the
// beta sign-up (/get-started, the target of every main button) and the page
// the contact form sends visitors to (/contact/thanks). The seed writes these
// into Pages; the routes fall back to them when the page is missing, so a
// database without the page still serves the form instead of a 404.
// Keep this file free of server imports.

type Block = Page['layout'][number]

export type DefaultPage = {
  slug: string
  title: string
  metaTitle?: string
  description: string
  noIndex?: boolean
  layout: Block[]
}

const settings = { background: 'default' as const }
const list = (items: string[]) => items.map((text) => ({ text }))

export const GET_STARTED_PAGE: DefaultPage = {
  slug: 'get-started',
  title: 'Sign up for the beta',
  description:
    'Revnator is in early access. Sign up for the beta and we set up your workspace with you: data, outreach, pipeline and reports on one platform.',
  layout: [
    {
      blockType: 'signupForm',
      head: {
        eyebrow: 'Early access',
        title: 'Sign up for the beta',
        lead: 'Revnator is in early access. We bring on new teams every week, set up the workspace with you, and email your login when it is ready.',
        layout: 'stacked',
      },
      steps: list([
        'Sign up with your work email',
        'A 30-minute call to map your revenue process',
        'Your workspace, set up with your own data',
      ]),
      settings,
    },
  ],
}

export const CONTACT_THANKS_PAGE: DefaultPage = {
  slug: 'contact-thanks',
  title: 'Message sent',
  description: 'Thanks for getting in touch with Revnator. Someone from the team will reply within one working day.',
  noIndex: true,
  layout: [
    {
      blockType: 'confirmation',
      title: 'Thanks. We have your message.',
      text: 'Someone from the team will reply within one working day.',
      link: { label: 'While you wait, see the platform', href: '/platform' },
      settings,
    },
  ],
}

export const DEFAULT_PAGES: DefaultPage[] = [GET_STARTED_PAGE, CONTACT_THANKS_PAGE]
