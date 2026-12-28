'use client'

import Link from 'next/link'

import type { FormText } from '@/lib/v2/siteText'

import { Icon } from '../Icon'

// Pieces shared by the contact, resource download and beta sign-up forms.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Checks the required name field and the email. `name` holds the one name
 * field the form asks for, keyed by its input name.
 */
export function checkContact(
  text: FormText,
  name: { name: string } | { firstName: string },
  email: string,
): Record<string, string> {
  const m = text.messages
  const next: Record<string, string> = {}
  if ('firstName' in name) {
    if (!name.firstName) next.firstName = m.firstNameRequired
  } else if (!name.name) {
    next.name = m.nameRequired
  }
  if (!email) next.email = m.emailRequired
  else if (!EMAIL.test(email)) next.email = m.emailInvalid
  return next
}

export function Field({
  prefix,
  name,
  label,
  type = 'text',
  autoComplete,
  error,
  required,
  optionalLabel,
}: {
  /** Keeps ids unique when two forms share a page. */
  prefix: string
  name: string
  label: string
  type?: string
  autoComplete?: string
  error?: string
  required?: boolean
  /** Shown after the label of a field that isn't required. */
  optionalLabel?: string
}) {
  const id = `${prefix}-${name}`
  return (
    <div className="rv-field">
      <label className="rv-label" htmlFor={id}>
        {label}
        {required ? (
          <span className="rv-required" aria-hidden="true">
            *
          </span>
        ) : (
          optionalLabel && <span className="rv-optional">{optionalLabel}</span>
        )}
      </label>
      <input
        className="rv-input rv-input--l"
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
      />
      {error && (
        <p className="rv-error" id={`${id}-err`}>
          <Icon name="warning" size={16} />
          {error}
        </p>
      )}
    </div>
  )
}

export function SubmitButton({
  sending,
  text,
  label,
  className,
}: {
  sending: boolean
  text: FormText
  label: string
  className: string
}) {
  return (
    <button type="submit" className={className} aria-busy={sending || undefined} aria-disabled={sending || undefined}>
      {sending ? text.messages.sending : label}
    </button>
  )
}

/** The note under a form, ending in the privacy policy link. */
export function PrivacyNote({ note, text }: { note: string; text: FormText }) {
  const m = text.messages
  return (
    <p className="ws-small">
      {note} <Link href={m.privacyHref}>{m.privacyLinkLabel}</Link>.
    </p>
  )
}
