'use client'

import { type FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { Icon } from '../Icon'

// Contact and demo form, ported from v2. Submissions go to /api/submit-form,
// which validates, rate-limits and stores them in the Lead submissions
// collection in Payload. The hidden "website" field is a honeypot for bots.
const TEAMS = ['Marketing', 'Sales', 'Operations', 'Leadership', 'Other']

export function ContactForm({ successPath, salesEmail }: { successPath?: string | null; salesEmail: string }) {
  const router = useRouter()
  // ?intent=question preselects that option. Read after mount so the form
  // stays in the static HTML.
  const [intent, setIntent] = useState<'demo' | 'question'>('demo')
  useEffect(() => {
    setIntent(new URLSearchParams(window.location.search).get('intent') === 'question' ? 'question' : 'demo')
  }, [])
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const next: Record<string, string> = {}
    if (!String(data.get('name') ?? '').trim()) next.name = 'Enter your name.'
    const email = String(data.get('email') ?? '').trim()
    if (!email) next.email = 'Enter your work email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter an email address like name@company.com.'
    setErrors(next)
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus()
      return
    }
    setState('sending')
    try {
      const team = String(data.get('team') ?? '')
      const r = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          source: 'contact-page',
          firstName: String(data.get('name') ?? '').trim(),
          email,
          company: String(data.get('company') ?? '').trim(),
          subject: `${intent === 'demo' ? 'Book a demo' : 'Question'}${team ? ` · ${team}` : ''}`,
          message: String(data.get('message') ?? '').trim(),
          website: String(data.get('website') ?? ''),
        }),
      })
      if (!r.ok) throw new Error(String(r.status))
      if (successPath) {
        router.push(successPath)
        return
      }
      setState('sent')
    } catch {
      setState('error')
    }
  }

  if (state === 'sent') {
    return (
      <div className="ws-sent" role="status">
        <span className="ws-sent__icon">
          <Icon name="check" size={24} />
        </span>
        <h2 className="ws-h3">Thanks. We have your message.</h2>
        <p className="ws-body">Someone from the team will reply within one working day.</p>
      </div>
    )
  }

  return (
    <form className="ws-form" onSubmit={submit} noValidate>
      <p className="rv-visually-hidden" aria-hidden="true">
        <label>
          Leave this empty <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <fieldset className="ws-form__intent">
        <legend className="rv-label">What can we help with?</legend>
        <label className="rv-check">
          <input type="radio" name="intent" value="demo" checked={intent === 'demo'} onChange={() => setIntent('demo')} />{' '}
          Book a demo
        </label>
        <label className="rv-check">
          <input
            type="radio"
            name="intent"
            value="question"
            checked={intent === 'question'}
            onChange={() => setIntent('question')}
          />{' '}
          Ask a question
        </label>
      </fieldset>

      <div className="ws-form__row">
        <Field name="name" label="Name" autoComplete="name" error={errors.name} required />
        <Field name="email" label="Work email" type="email" autoComplete="email" error={errors.email} required />
      </div>
      <div className="ws-form__row">
        <Field name="company" label="Company" autoComplete="organization" />
        <div className="rv-field">
          <label className="rv-label" htmlFor="f-team">
            Your team
          </label>
          <select className="rv-select" id="f-team" name="team" defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {TEAMS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="rv-field">
        <label className="rv-label" htmlFor="f-message">
          How does your team generate revenue today? <span className="rv-optional">Optional</span>
        </label>
        <textarea className="rv-textarea" id="f-message" name="message" rows={4} />
      </div>
      {state === 'error' && (
        <p className="rv-error" role="alert">
          <Icon name="warning" size={16} />
          The message did not send. Try again, or email {salesEmail}.
        </p>
      )}
      <div className="ws-actions">
        <button type="submit" className="rv-btn rv-btn--l" aria-busy={state === 'sending' || undefined}>
          {state === 'sending' ? 'Sending' : 'Send'}
        </button>
        <p className="ws-small">
          We use your details only to reply. See the <Link href="/legal/privacy-policy">privacy policy</Link>.
        </p>
      </div>
    </form>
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
  const id = `f-${name}`
  return (
    <div className="rv-field">
      <label className="rv-label" htmlFor={id}>
        {label}
        {required && (
          <span className="rv-required" aria-hidden="true">
            *
          </span>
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
