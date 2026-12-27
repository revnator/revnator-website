'use client'

import { type FormEvent, useState } from 'react'
import Link from 'next/link'

import { Icon } from '@/components/site/Icon'

// Early-access sign-up. Submissions go to /api/submit-form (formType
// "beta-signup"), which stores them in Lead submissions.
export default function GetStartedPage() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [email, setEmail] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const value = (k: string) => String(data.get(k) ?? '').trim()
    const next: Record<string, string> = {}
    if (!value('firstName')) next.firstName = 'Enter your first name.'
    if (!value('email')) next.email = 'Enter your work email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email')))
      next.email = 'Enter an email address like name@company.com.'
    setErrors(next)
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus()
      return
    }
    setState('sending')
    try {
      const r = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'beta-signup',
          source: 'get-started-page',
          firstName: value('firstName'),
          lastName: value('lastName'),
          email: value('email'),
          website: value('website'),
        }),
      })
      if (!r.ok) throw new Error(String(r.status))
      setEmail(value('email'))
      setState('sent')
    } catch {
      setState('error')
    }
  }

  return (
    <div className="ws-section">
      <div className="ws-wrap ws-split">
        <div className="ws-head">
          <p className="ws-eyebrow">Early access</p>
          <h1 className="ws-h1">Try Revnator free</h1>
          <p className="ws-lead">
            Join the early access programme. We onboard new teams every week and email your login details when your
            workspace is ready.
          </p>
          <p className="ws-small">No credit card. Nothing to install.</p>
        </div>
        <div className="ws-contact__form">
          {state === 'sent' ? (
            <div className="ws-sent" role="status">
              <span className="ws-sent__icon">
                <Icon name="check" size={24} />
              </span>
              <h2 className="ws-h3">Thanks. You&rsquo;re on the list.</h2>
              <p className="ws-body">We&rsquo;ll email {email} with a link to your workspace.</p>
              <Link className="ws-more" href="/platform">
                While you wait, see the platform <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          ) : (
            <form className="ws-form" onSubmit={onSubmit} noValidate aria-labelledby="gs-title">
              <h2 id="gs-title" className="ws-h3">
                Request early access
              </h2>
              <p className="rv-visually-hidden" aria-hidden="true">
                <label>
                  Leave this empty <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              <Field name="firstName" label="First name" autoComplete="given-name" error={errors.firstName} required />
              <Field name="lastName" label="Last name" autoComplete="family-name" />
              <Field
                name="email"
                label="Work email"
                type="email"
                autoComplete="email"
                error={errors.email}
                required
              />
              {state === 'error' && (
                <p className="rv-error" role="alert">
                  <Icon name="warning" size={16} />
                  The request did not send. Try again in a minute.
                </p>
              )}
              <button
                type="submit"
                className="rv-btn rv-btn--l ws-form__submit"
                aria-busy={state === 'sending' || undefined}
              >
                {state === 'sending' ? 'Sending' : 'Request access'}
              </button>
              <p className="ws-small">
                We use your details to set up your workspace. See the{' '}
                <Link href="/legal/privacy-policy">privacy policy</Link>.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({
  name,
  label,
  type = 'text',
  autoComplete,
  error,
  required,
}: {
  name: string
  label: string
  type?: string
  autoComplete?: string
  error?: string
  required?: boolean
}) {
  const id = `gs-${name}`
  return (
    <div className="rv-field">
      <label className="rv-label" htmlFor={id}>
        {label}
        {required ? (
          <span className="rv-required" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="rv-optional">Optional</span>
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
