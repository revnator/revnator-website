'use client'

import { type FormEvent, useRef, useState } from 'react'

import { postLead } from '@/lib/v2/lead'
import { type FormText, fill } from '@/lib/v2/siteText'

import { Icon } from '../Icon'
import { Field, PrivacyNote, SubmitButton, checkContact } from '../forms/fields'
import { Sent } from '../forms/Sent'
import { TURNSTILE_PENDING, Turnstile, type TurnstileHandle, turnstileEnabled } from '../forms/Turnstile'

// Request form for a gated resource, ported from v2. Submissions go to
// /api/submit-form, which validates, rate-limits and stores them in Lead
// submissions. When the resource has a download link, the confirmation
// shows it; otherwise the team sends the resource by email. The text comes
// from Settings → Site settings → Forms; the heading and button from the
// resource type.

type Props = {
  /** "<type>/<slug>", stored as the lead's source. */
  resource: string
  formType: 'ebook' | 'whitepaper' | 'template' | 'webinar'
  title: string
  heading: string
  submit: string
  text: FormText
}

export function ResourceForm({ resource, formType, title, heading, submit, text }: Props) {
  const { labels, resource: rt } = text
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverMessage, setServerMessage] = useState<string | null>(null)
  // The download link comes back from the API, so it is never in the page HTML.
  const [file, setFile] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const turnstile = useRef<TurnstileHandle>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    const value = (k: string) => String(data.get(k) ?? '').trim()
    const next = checkContact(text, { name: value('name') }, value('email'))
    setErrors(next)
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus()
      return
    }
    if (turnstileEnabled && !token) {
      setServerMessage(TURNSTILE_PENDING)
      setState('error')
      return
    }
    setState('sending')
    const r = await postLead({
      formType,
      source: `resource:${resource}`,
      firstName: value('name'),
      email: value('email'),
      company: value('company'),
      teamSize: value('size'),
      subject: title,
      website: String(data.get('website') ?? ''),
      turnstileToken: token ?? '',
    })
    turnstile.current?.reset()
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
      <Sent title={rt.successTitle}>
        {file ? (
          <>
            <p className="ws-body">{fill(rt.successFile, { title })}</p>
            <a className="rv-btn rv-btn--l" href={file} target="_blank" rel="noopener noreferrer">
              {rt.openLabel}
            </a>
          </>
        ) : (
          <p className="ws-body">{fill(rt.successEmail, { title })}</p>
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
      <Field prefix="r" name="name" label={labels.name} autoComplete="name" error={errors.name} required />
      <Field
        prefix="r"
        name="email"
        label={labels.email}
        type="email"
        autoComplete="email"
        error={errors.email}
        required
      />
      <Field
        prefix="r"
        name="company"
        label={labels.company}
        autoComplete="organization"
        optionalLabel={labels.optional}
      />
      <div className="rv-field">
        <label className="rv-label" htmlFor="r-size">
          {labels.teamSize} <span className="rv-optional">{labels.optional}</span>
        </label>
        <select className="rv-select" id="r-size" name="size" defaultValue="">
          <option value="">{labels.choose}</option>
          {rt.teamSizes.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <Turnstile action="resource" onToken={setToken} ref={turnstile} />
      {state === 'error' && (
        <p className="rv-error" role="alert">
          <Icon name="warning" size={16} />
          {serverMessage ?? rt.error}
        </p>
      )}
      <SubmitButton
        sending={state === 'sending'}
        text={text}
        label={submit}
        className="rv-btn rv-btn--l ws-form__submit"
      />
      <PrivacyNote note={rt.privacyNote} text={text} />
    </form>
  )
}
