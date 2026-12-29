'use client'

import { type ReactNode, createContext, useContext } from 'react'

import { type ErrorPagesText, SITE_TEXT } from '@/lib/v2/siteText'

// The "Something went wrong" text for error.tsx. Error boundaries are client
// components and can't read Payload, so the root layout passes the text down.
const ErrorTextContext = createContext<ErrorPagesText['error']>(SITE_TEXT.errors.error)

export function ErrorTextProvider({ value, children }: { value: ErrorPagesText['error']; children: ReactNode }) {
  return <ErrorTextContext.Provider value={value}>{children}</ErrorTextContext.Provider>
}

export const useErrorText = () => useContext(ErrorTextContext)
