// Site-wide text from Settings → Site settings: the default closing section,
// the lead forms and the 404 and error pages. Each value falls back to the
// wording below when the field is empty, so a blank field never leaves a gap
// on the page. Text marked {email} or {title} has the value put in its place.

export type LinkItem = { label: string; href: string; text: string }

export type ClosingText = { title: string; lead: string; steps: string[] }

export type FormText = {
  labels: {
    name: string
    firstName: string
    lastName: string
    email: string
    company: string
    team: string
    teamSize: string
    choose: string
    optional: string
  }
  messages: {
    nameRequired: string
    firstNameRequired: string
    emailRequired: string
    emailInvalid: string
    sending: string
    privacyLinkLabel: string
    privacyHref: string
  }
  contact: {
    intentLegend: string
    intentDemo: string
    intentQuestion: string
    messageLabel: string
    teams: string[]
    submit: string
    error: string
    privacyNote: string
    successTitle: string
    successText: string
  }
  resource: {
    teamSizes: string[]
    error: string
    privacyNote: string
    successTitle: string
    successFile: string
    openLabel: string
    successEmail: string
  }
  signup: {
    heading: string
    submit: string
    error: string
    privacyNote: string
    successTitle: string
    successText: string
    nextLabel: string
    nextHref: string
  }
}

export type ErrorPagesText = {
  notFound: { code: string; title: string; lead: string; buttonLabel: string; buttonHref: string; links: LinkItem[] }
  error: { eyebrow: string; title: string; lead: string; retryLabel: string; homeLabel: string; supportEmail: string }
}

export type SiteText = { closing: ClosingText; forms: FormText; errors: ErrorPagesText }

export const SITE_TEXT: SiteText = {
  closing: {
    title: 'Run your revenue on one platform',
    lead: 'Revnator is in early access. Sign up and we set up your workspace with you.',
    steps: [
      'Sign up for the beta',
      'A 30-minute call to map your revenue process',
      'Your workspace, set up with your own data',
    ],
  },
  forms: {
    labels: {
      name: 'Name',
      firstName: 'First name',
      lastName: 'Last name',
      email: 'Work email',
      company: 'Company',
      team: 'Your team',
      teamSize: 'Team size',
      choose: 'Choose one',
      optional: 'Optional',
    },
    messages: {
      nameRequired: 'Enter your name.',
      firstNameRequired: 'Enter your first name.',
      emailRequired: 'Enter your work email.',
      emailInvalid: 'Enter an email address like name@company.com.',
      sending: 'Sending',
      privacyLinkLabel: 'privacy policy',
      privacyHref: '/legal/privacy-policy',
    },
    contact: {
      intentLegend: 'What can we help with?',
      intentDemo: 'Book a demo',
      intentQuestion: 'Ask a question',
      messageLabel: 'How does your team generate revenue today?',
      teams: ['Marketing', 'Sales', 'Operations', 'Leadership', 'Other'],
      submit: 'Send',
      error: 'The message did not send. Try again, or email {email}.',
      privacyNote: 'We use your details only to reply. See the',
      successTitle: 'Thanks. We have your message.',
      successText: 'Someone from the team will reply within one working day.',
    },
    resource: {
      teamSizes: ['1–5', '6–20', '21–50', '51–200', '200+'],
      error: 'The request did not send. Try again in a minute.',
      privacyNote: 'We use your details to send this and the occasional related guide. Unsubscribe any time. See the',
      successTitle: 'Thanks. It’s on its way.',
      successFile: 'Your copy of {title} is ready.',
      openLabel: 'Open it now',
      successEmail: 'We’ll email {title} to you within one working day.',
    },
    signup: {
      heading: 'Your details',
      submit: 'Sign up for beta',
      error: 'The sign-up did not send. Try again in a minute, or email {email}.',
      privacyNote: 'We use your details to set up your workspace. See the',
      successTitle: 'Thanks. You’re on the list.',
      successText: 'We’ll email {email} with a link to your workspace.',
      nextLabel: 'While you wait, see the platform',
      nextHref: '/platform',
    },
  },
  errors: {
    notFound: {
      code: 'Error 404',
      title: 'This page has moved or never existed',
      lead: 'The site was rebuilt in December 2026, so some old addresses have changed.',
      buttonLabel: 'Go to the home page',
      buttonHref: '/',
      links: [
        { href: '/platform', label: 'Platform', text: 'The six capabilities and twelve modules.' },
        { href: '/pricing', label: 'Pricing', text: 'Plans, per user, per month.' },
        { href: '/docs', label: 'Documentation', text: 'Set-up guides and the API reference.' },
        { href: '/blog', label: 'Blog', text: 'Notes on running revenue with a lean team.' },
      ],
    },
    error: {
      eyebrow: 'Error',
      title: 'Something went wrong',
      lead: 'The page hit an unexpected error. Try again, or email {email} if it keeps happening.',
      retryLabel: 'Try again',
      homeLabel: 'Go to the home page',
      supportEmail: 'support@revnator.com',
    },
  },
}

/**
 * Fills every empty value in `value` from `fallback`. Strings count as empty
 * when blank; lists when they have no items.
 */
export function withDefaults<T>(fallback: T, value: unknown): T {
  if (typeof fallback === 'string') {
    return (typeof value === 'string' && value.trim() ? value.trim() : fallback) as T
  }
  if (Array.isArray(fallback)) {
    return (Array.isArray(value) && value.length > 0 ? value : fallback) as T
  }
  if (fallback && typeof fallback === 'object') {
    const source = value && typeof value === 'object' ? (value as Record<string, unknown>) : {}
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(fallback)) out[k] = withDefaults(v, source[k])
    return out as T
  }
  return fallback
}

/** Splits text at a {key} placeholder: [before, after], or null without one. */
export function splitAt(text: string, key: string): [string, string] | null {
  const i = text.indexOf(`{${key}}`)
  return i < 0 ? null : [text.slice(0, i), text.slice(i + key.length + 2)]
}

/** Puts plain values in place of {key} placeholders. */
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m)
}
