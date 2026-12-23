import type { Metadata } from 'next'
import type { ContactPage as ContactPageType } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'

import { ContactHero } from '@/components/sections/ContactHero'
import { ContactOptions } from '@/components/sections/ContactOptions'
import { ContactMain } from '@/components/sections/ContactMain'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

// Static + ISR. Payload afterChange hooks call revalidateTag() for instant updates;
// the hourly window is a safety net for data that is not tag-tracked.
export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  try {
    const page = (await getCachedGlobal('contact-page', 1)()) as ContactPageType
    return {
      title: page.meta?.title || 'Contact',
      description:
        page.meta?.description ||
        'Get in touch with the Revnator team. Sales inquiries, support, or partnership opportunities.',
    }
  } catch {
    return { title: 'Contact', description: 'Get in touch with the Revnator team. Sales inquiries, support, or partnership opportunities.' }
  }
}

export default async function ContactPage(): Promise<React.ReactElement> {
  let page: ContactPageType
  try {
    page = (await getCachedGlobal('contact-page', 1)()) as ContactPageType
  } catch (error) {
    rethrowRenderError(error)
    console.error('Failed to fetch contact-page global:', error)
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <p className="text-muted">This page is temporarily unavailable.</p>
      </main>
    )
  }

  const heroData = {
    label: page.heroLabel || 'CONTACT',
    heading: page.heroHeading || 'Get in touch',
    subheading:
      page.heroSubheading ||
      "Have a question, want a demo, or interested in a partnership? We'd love to hear from you.",
  }

  const options = (page.contactOptions ?? []).map((opt) => ({
    icon: opt.icon,
    title: opt.title,
    linkLabel: opt.linkLabel,
    href: opt.href,
  }))

  const mainData = {
    formHeading: page.formHeading || 'Send us a message',
    subjectOptions: (page.subjectOptions ?? []).map((s) => s.label),
    infoBlocks: (page.contactInfoBlocks ?? []).map((b) => ({
      icon: b.icon,
      label: b.label,
      text: b.text,
    })),
  }

  return (
    <main>
      <ContactHero data={heroData} />
      {options.length > 0 && <ContactOptions options={options} />}
      <ContactMain data={mainData} />
    </main>
  )
}
