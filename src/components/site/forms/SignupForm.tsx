'use client'

import { type FormEvent, useRef, useState } from 'react'
import Link from 'next/link'

import { Icon } from '@/components/site/Icon'
import { Field, PrivacyNote, SubmitButton, checkContact } from '@/components/site/forms/fields'
import { Sent } from '@/components/site/forms/Sent'
import {
  TURNSTILE_PENDING,
  Turnstile,
  type TurnstileHandle,
  turnstileEnabled,
} from '@/components/site/forms/Turnstile'
import { postLead } from '@/lib/v2/lead'
import { type FormText, fill, splitAt } from '@/lib/v2/siteText'

// Early-access sign-up. Submissions go to /api/submit-form (formType
// "beta-signup"), which stores them in Lead submissions. The text comes from
// Settings → Site settings → Forms.
export function SignupForm({ text, salesEmail }: { text: FormText; salesEmail: string }) {
  const { labels, signup } = text
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [email, setEmail] = useState('')
  const [serverMessage, setServerMessage] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const turnstile = useRef<TurnstileHandle>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    const value = (k: string) => String(data.get(k) ?? '').trim()
    const next = checkContact(text, { firstName: value('firstName') }, value('email'))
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
      formType: 'beta-signup',
      source: 'get-started-page',
      firstName: value('firstName'),
      lastName: value('lastName'),
      email: value('email'),
      website: value('website'),
      turnstileToken: token ?? '',
    })
    turnstile.current?.reset()
    if (!r.ok) {
      setServerMessage(r.message)
      setState('error')
      return
    }
    setEmail(value('email'))
    setState('sent')
  }

  if (state === 'sent') {
    return (
      <Sent title={signup.successTitle}>
        <p className="ws-body">{fill(signup.successText, { email })}</p>
        <Link className="ws-more" href={signup.nextHref}>
          {signup.nextLabel} <Icon name="arrow-right" size={16} />
        </Link>
      </Sent>
    )
  }

  const errorParts = splitAt(signup.error, 'email')

  return (
    <form className="ws-form" onSubmit={onSubmit} noValidate aria-labelledby="gs-title">
      <h2 id="gs-title" className="ws-h3">
        {signup.heading}
      </h2>
      <p className="rv-visually-hidden" aria-hidden="true">
        <label>
          Leave this empty <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <Field
        prefix="gs"
        name="firstName"
        label={labels.firstName}
        autoComplete="given-name"
        error={errors.firstName}
        required
      />
      <Field
        prefix="gs"
        name="lastName"
        label={labels.lastName}
        autoComplete="family-name"
        optionalLabel={labels.optional}
      />
      <Field
        prefix="gs"
        name="email"
        label={labels.email}
        type="email"
        autoComplete="email"
        error={errors.email}
        required
      />
      <Turnstile action="signup" onToken={setToken} ref={turnstile} />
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
              signup.error
            ))}
        </p>
      )}
      <SubmitButton
        sending={state === 'sending'}
        text={text}
        label={signup.submit}
        className="rv-btn rv-btn--l ws-form__submit"
      />
      <PrivacyNote note={signup.privacyNote} text={text} />
    </form>
  )
}
