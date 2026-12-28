'use client'

import { type FormEvent, useState } from 'react'
import Link from 'next/link'

import { postLead } from '@/lib/v2/lead'

import { Icon } from '../Icon'
import { Sent } from '../forms/Sent'

// Request form for a gated resource, ported from v2. Submissions go to
// /api/submit-form, which validates, rate-limits and stores them in Lead
// submissions. When the resource has a download link, the confirmation
// shows it; otherwise the team sends the resource by email.
const SIZES = ['1–5', '6–20', '21–50', '51–200', '200+']

type Props = {
  /** "<type>/<slug>", stored as the lead's source. */
  resource: string
  formType: 'ebook' | 'whitepaper' | 'template' | 'webinar'
  title: string
  heading: string
  submit: string
}

export function ResourceForm({ resource, formType, title, heading, submit }: Props) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverMessage, setServerMessage] = useState<string | null>(null)
  // The download link comes back from the API, so it is never in the page HTML.
  const [file, setFile] = useState<string | null>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'sending') return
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
    const r = await postLead({
      formType,
      source: `resource:${resource}`,
      firstName: String(data.get('name') ?? '').trim(),
      email,
      company: String(data.get('company') ?? '').trim(),
      teamSize: String(data.get('size') ?? ''),
      subject: title,
      website: String(data.get('website') ?? ''),
    })
    if (!r.ok) {
      setServerMessage(r.message)
      setState('error')
      return
    }
    setFile(r.file)
    setState('sent')
  }

  if (state === 'sent') {
    return (
      <Sent title={<>Thanks. It&rsquo;s on its way.</>}>
        {file ? (
          <>
            <p className="ws-body">Your copy of {title} is ready.</p>
            <a className="rv-btn rv-btn--l" href={file} target="_blank" rel="noopener noreferrer">
              Open it now
            </a>
          </>
        ) : (
          <p className="ws-body">We&rsquo;ll email {title} to you within one working day.</p>
        )}
      </Sent>
    )
  }

  return (
    <form className="ws-form" onSubmit={onSubmit} noValidate aria-labelledby="res-form-title">
      <h2 id="res-form-title" className="ws-h3">
        {heading}
      </h2>
      <p className="rv-visually-hidden" aria-hidden="true">
        <label>
          Leave this empty <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <Field name="name" label="Name" autoComplete="name" error={errors.name} required />
      <Field name="email" label="Work email" type="email" autoComplete="email" error={errors.email} required />
      <Field name="company" label="Company" autoComplete="organization" />
      <div className="rv-field">
        <label className="rv-label" htmlFor="r-size">
          Team size <span className="rv-optional">Optional</span>
        </label>
        <select className="rv-select" id="r-size" name="size" defaultValue="">
          <option value="">Choose one</option>
          {SIZES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      {state === 'error' && (
        <p className="rv-error" role="alert">
          <Icon name="warning" size={16} />
          {serverMessage ?? 'The request did not send. Try again in a minute.'}
        </p>
      )}
      <button
        type="submit"
        className="rv-btn rv-btn--l ws-form__submit"
        aria-busy={state === 'sending' || undefined}
        aria-disabled={state === 'sending' || undefined}
      >
        {state === 'sending' ? 'Sending' : submit}
      </button>
      <p className="ws-small">
        We use your details to send this and the occasional related guide. Unsubscribe any time. See the{' '}
        <Link href="/legal/privacy-policy">privacy policy</Link>.
      </p>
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
  const id = `r-${name}`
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
