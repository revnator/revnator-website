'use client'

import { type FormEvent, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'

import { postLead } from '@/lib/v2/lead'
import { type FormText, splitAt } from '@/lib/v2/siteText'

import { Icon } from '../Icon'
import { Field, PrivacyNote, SubmitButton, checkContact } from '../forms/fields'
import { Sent } from '../forms/Sent'
import { TURNSTILE_PENDING, Turnstile, type TurnstileHandle, turnstileEnabled } from '../forms/Turnstile'

// Contact and demo form, ported from v2. Submissions go to /api/submit-form,
// which validates, rate-limits and stores them in the Lead submissions
// collection in Payload. The hidden "website" field is a honeypot for bots.
// The text comes from Settings → Site settings → Forms.
export function ContactForm({
  successPath,
  salesEmail,
  text,
}: {
  successPath?: string | null
  salesEmail: string
  text: FormText
}) {
  const { labels, contact } = text
  const router = useRouter()
  // ?intent=question preselects that option. Read after mount so the form
  // stays in the static HTML.
  const [intent, setIntent] = useState<'demo' | 'question'>('demo')
  useEffect(() => {
    setIntent(new URLSearchParams(window.location.search).get('intent') === 'question' ? 'question' : 'demo')
  }, [])
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverMessage, setServerMessage] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const turnstile = useRef<TurnstileHandle>(null)

  async function submit(e: FormEvent<HTMLFormElement>) {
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
    const team = value('team')
    const r = await postLead({
      formType: 'contact',
      source: 'contact-page',
      firstName: value('name'),
      email: value('email'),
      company: value('company'),
      // The lead's subject uses the visitor's wording for the choice.
      subject: `${intent === 'demo' ? contact.intentDemo : contact.intentQuestion}${team ? ` · ${team}` : ''}`,
      message: value('message'),
      website: String(data.get('website') ?? ''),
      turnstileToken: token ?? '',
    })
    turnstile.current?.reset()
    if (!r.ok) {
      setServerMessage(r.message)
      setState('error')
      return
    }
    if (successPath) {
      router.push(successPath)
      return
    }
    setState('sent')
  }

  if (state === 'sent') {
    return (
      <Sent title={contact.successTitle}>
        <p className="ws-body">{contact.successText}</p>
      </Sent>
    )
  }

  const errorParts = splitAt(contact.error, 'email')

  return (
    <form className="ws-form" onSubmit={submit} noValidate>
      <p className="rv-visually-hidden" aria-hidden="true">
        <label>
          Leave this empty <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <fieldset className="ws-form__intent">
        <legend className="rv-label">{contact.intentLegend}</legend>
        <label className="rv-check">
          <input type="radio" name="intent" value="demo" checked={intent === 'demo'} onChange={() => setIntent('demo')} />{' '}
          {contact.intentDemo}
        </label>
        <label className="rv-check">
          <input
            type="radio"
            name="intent"
            value="question"
            checked={intent === 'question'}
            onChange={() => setIntent('question')}
          />{' '}
          {contact.intentQuestion}
        </label>
      </fieldset>

      <div className="ws-form__row">
        <Field prefix="f" name="name" label={labels.name} autoComplete="name" error={errors.name} required />
        <Field
          prefix="f"
          name="email"
          label={labels.email}
          type="email"
          autoComplete="email"
          error={errors.email}
          required
        />
      </div>
      <div className="ws-form__row">
        <Field prefix="f" name="company" label={labels.company} autoComplete="organization" />
        <div className="rv-field">
          <label className="rv-label" htmlFor="f-team">
            {labels.team}
          </label>
          <select className="rv-select" id="f-team" name="team" defaultValue="">
            <option value="" disabled>
              {labels.choose}
            </option>
            {contact.teams.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="rv-field">
        <label className="rv-label" htmlFor="f-message">
          {contact.messageLabel} <span className="rv-optional">{labels.optional}</span>
        </label>
        <textarea className="rv-textarea" id="f-message" name="message" rows={4} />
      </div>
      <Turnstile action="contact" onToken={setToken} ref={turnstile} />
      {state === 'error' && (
        <p className="rv-error" role="alert">
          <Icon name="warning" size={16} />
          {serverMessage ??
            (errorParts ? (
              <>
                {errorParts[0]}
                <a href={`mailto:${salesEmail}`}>{salesEmail}</a>
                {errorParts[1]}
              </>
            ) : (
              contact.error
            ))}
        </p>
      )}
      <div className="ws-actions">
        <SubmitButton sending={state === 'sending'} text={text} label={contact.submit} className="rv-btn rv-btn--l" />
        <PrivacyNote note={contact.privacyNote} text={text} />
      </div>
    </form>
  )
}
