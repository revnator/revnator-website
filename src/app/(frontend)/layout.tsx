import type { Metadata, Viewport } from 'next'
import type { SiteSetting } from '@/payload-types'

import '@fontsource-variable/instrument-sans'
import Script from 'next/script'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { ArtObserver } from '@/components/site/ArtObserver'
import { INTRO_SCRIPT, Intro } from '@/components/site/Intro'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { actions, brand, footer, nav } from '@/components/site/shell'
import { Providers } from '@/providers'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'
import { getCachedGlobal } from '@/utilities/getGlobals'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { getImageUrl } from '@/lib/getImageUrl'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'

// Static + ISR. Payload afterChange hooks call revalidateTag() for instant updates;
// the hourly window is a safety net for data that is not tag-tracked.
export const revalidate = 3600

export const viewport: Viewport = { themeColor: '#02644F', width: 'device-width', initialScale: 1 }

// The v2 brand icons in /public. The old Site Settings favicon upload is no
// longer used; phase 2 decides whether it stays as an override.
const brandIcons: Pick<Metadata, 'icons' | 'manifest'> = {
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  let siteSettings: SiteSetting | null = null
  try {
    siteSettings = (await getCachedGlobal('site-settings', 1)()) as SiteSetting
  } catch (error) {
    rethrowRenderError(error)
    console.error('Layout site settings fetch failed:', error)
  }

  return (
    // The v2 design is light only; data-theme is fixed so tokens.css never
    // switches to its dark set.
    <html lang="en-GB" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className="rv-root">
        {siteSettings?.googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteSettings.googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${siteSettings.googleAnalyticsId}');
              `}
            </Script>
          </>
        )}
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Intro />
          <a className="ws-skip" href="#main">
            Skip to content
          </a>
          <SiteHeader nav={nav} actions={actions} />
          {/* A div, not <main>: pages not yet rebuilt render their own <main>.
              Switch to <main> once every page uses the v2 design. */}
          <div id="main" tabIndex={-1} className="ws-main">
            {children}
          </div>
          <SiteFooter columns={footer} brand={brand} actions={actions} />
          <ArtObserver />
        </Providers>
      </body>
    </html>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = await getCachedGlobal('site-settings', 1)() as SiteSetting

    const siteName = settings.siteName || 'Revnator'
    const defaultTitle = settings.defaultMetaTitle || 'Revnator — B2B Sales OS'
    const defaultDescription =
      settings.defaultMetaDescription ||
      'Revnator is the all-in-one B2B Sales OS that unifies your contacts, accounts, email, pipeline, and revenue operations.'

    const ogImage =
      getOgImageUrl(settings.defaultOgImage) || getImageUrl(settings.defaultOgImage, 'ogImage')

    return {
      metadataBase: new URL(getServerSideURL()),
      title: {
        default: defaultTitle,
        template: `%s | ${siteName}`,
      },
      description: defaultDescription,
      ...brandIcons,
      openGraph: mergeOpenGraph({
        siteName,
        title: defaultTitle,
        description: defaultDescription,
        images: ogImage ? [{ url: ogImage }] : undefined,
      }),
      twitter: {
        card: 'summary_large_image',
        creator: '@revnator',
      },
    }
  } catch (error) {
    rethrowRenderError(error)
    console.error('Layout metadata fetch failed:', error)
    return {
      metadataBase: new URL(getServerSideURL()),
      title: {
        default: 'Revnator — B2B Sales OS',
        template: '%s | Revnator',
      },
      ...brandIcons,
      description:
        'The all-in-one sales workspace for lean B2B teams.',
    }
  }
}
