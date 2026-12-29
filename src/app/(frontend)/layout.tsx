import type { Metadata, Viewport } from 'next'
import type { SiteSetting } from '@/payload-types'

// Latin Extended glyphs only: the Latin face below comes first in the stack.
import '@fontsource-variable/instrument-sans'
import localFont from 'next/font/local'
import Script from 'next/script'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { ArtObserver } from '@/components/site/ArtObserver'
import { INTRO_SCRIPT, Intro } from '@/components/site/Intro'
import { JsonLd } from '@/components/site/JsonLd'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { getShell } from '@/lib/v2/shell'
import { getSiteText } from '@/lib/v2/site'
import { ErrorTextProvider } from '@/components/site/ErrorText'
import { Providers } from '@/providers'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'
import { getCachedGlobal } from '@/utilities/getGlobals'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'
import { getOgImageUrl } from '@/lib/getOgImageUrl'
import { getImageUrl } from '@/lib/getImageUrl'
import { rethrowRenderError } from '@/utilities/rethrowRenderError'
import { BRAND_NAME, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from '@/lib/v2/brand'
import { DEFAULT_OG_IMAGE } from '@/lib/v2/seo'

// Static + ISR. Payload afterChange hooks call revalidateTag() for instant updates;
// the hourly window is a safety net for data that is not tag-tracked.
export const revalidate = 3600

// Instrument Sans (Latin) through next/font: preloaded, and with a fallback
// face sized to its metrics so the swap does not shift the layout.
const instrument = localFont({
  src: '../../../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-instrument',
  adjustFontFallback: 'Arial',
})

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
  const [shell, siteText] = await Promise.all([getShell(), getSiteText()])
  const sameAs = shell.footer.social.map((s) => s.href)

  return (
    // The v2 design is light only; data-theme is fixed so tokens.css never
    // switches to its dark set.
    <html lang="en-GB" data-theme="light" className={instrument.variable} suppressHydrationWarning>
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
          {/* Only in preview: the bar asks /api/users/me on load, which for ordinary
              visitors meant a serverless call and a database query on every page view. */}
          {isEnabled && <AdminBar adminBarProps={{ preview: true }} />}

          <Intro />
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: BRAND_NAME,
              url: getServerSideURL(),
              logo: `${getServerSideURL()}/icon-512.png`,
              description: DEFAULT_DESCRIPTION,
              // The profiles in Settings → Footer → Social links.
              ...(sameAs.length > 0 ? { sameAs } : {}),
            }}
          />
          <a className="ws-skip" href="#main">
            Skip to content
          </a>
          <SiteHeader nav={shell.nav} actions={shell.actions} />
          {/* The page's main landmark. Pages render sections, not their own <main>. */}
          <main id="main" tabIndex={-1} className="ws-main">
            <ErrorTextProvider value={siteText.errors.error}>{children}</ErrorTextProvider>
          </main>
          <SiteFooter footer={shell.footer} />
          <ArtObserver />
        </Providers>
      </body>
    </html>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = await getCachedGlobal('site-settings', 1)() as SiteSetting

    const siteName = BRAND_NAME
    const defaultTitle = settings.defaultMetaTitle || DEFAULT_TITLE
    const defaultDescription =
      settings.defaultMetaDescription ||
      DEFAULT_DESCRIPTION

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
        images: [ogImage ? { url: ogImage } : DEFAULT_OG_IMAGE],
      }),
      twitter: {
        card: 'summary_large_image',
        creator: '@revnator',
        images: [ogImage || DEFAULT_OG_IMAGE.url],
      },
    }
  } catch (error) {
    rethrowRenderError(error)
    console.error('Layout metadata fetch failed:', error)
    return {
      metadataBase: new URL(getServerSideURL()),
      title: {
        default: DEFAULT_TITLE,
        template: `%s | ${BRAND_NAME}`,
      },
      ...brandIcons,
      description: DEFAULT_DESCRIPTION,
      openGraph: mergeOpenGraph({ siteName: BRAND_NAME, images: [DEFAULT_OG_IMAGE] }),
      twitter: { card: 'summary_large_image', images: [DEFAULT_OG_IMAGE.url] },
    }
  }
}
