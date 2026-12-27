import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign up for the beta',
  description:
    'Revnator is in early access. Sign up for the beta and we set up your workspace with you: data, outreach, pipeline and reports on one platform.',
  alternates: { canonical: '/get-started' },
  openGraph: {
    title: 'Sign up for the Revnator beta',
    description: 'Early access to the revenue operating system for lean teams.',
  },
}

export default function GetStartedLayout({ children }: { children: React.ReactNode }): React.ReactElement {
  return <>{children}</>
}
