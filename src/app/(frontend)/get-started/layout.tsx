import type { Metadata } from 'next'

import { pageMetadata } from '@/lib/v2/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Sign up for the beta',
  description:
    'Revnator is in early access. Sign up for the beta and we set up your workspace with you: data, outreach, pipeline and reports on one platform.',
  path: '/get-started',
})

export default function GetStartedLayout({ children }: { children: React.ReactNode }): React.ReactElement {
  return <>{children}</>
}
