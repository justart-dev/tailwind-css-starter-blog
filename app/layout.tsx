import 'css/tailwind.css'
import 'css/search.css'
import 'pliny/search/algolia.css'
import 'remark-github-blockquote-alert/alert.css'

import { Analytics, AnalyticsConfig } from 'pliny/analytics'
import { SearchProvider, SearchConfig } from 'pliny/search'
import Header from '@/components/Header'
import SectionContainer from '@/components/SectionContainer'
import Footer from '@/components/Footer'
import siteMetadata from '@/data/siteMetadata'
import { ThemeProviders } from './theme-providers'
import { inter, geistMono } from './fonts'
import { TranslationProvider } from '@/components/TranslationContext'
import { Metadata } from 'next'
import Script from 'next/script'
import { jsonLdScript } from 'lib/jsonLd'

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.headerTitle}`,
  },
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.title,
    images: [
      {
        url: siteMetadata.socialBanner,
        width: 1200,
        height: 630,
        alt: siteMetadata.title,
      },
    ],
    locale: siteMetadata.locale.replace('-', '_'),
    type: 'website',
  },
  alternates: {
    canonical: siteMetadata.siteUrl,
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
    creator: '@justart_dev',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const basePath = process.env.BASE_PATH || ''
  const sameAs = [siteMetadata.github, siteMetadata.notion, siteMetadata.threads].filter(Boolean)
  const siteUrl = siteMetadata.siteUrl

  return (
    <html
      lang={siteMetadata.language}
      className={`${inter.variable} ${geistMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <link
        rel="apple-touch-icon"
        sizes="76x76"
        href={`${basePath}/static/favicons/apple-touch-icon.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${basePath}/static/favicons/favicon-32x32.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={`${basePath}/static/favicons/favicon-16x16.png`}
      />
      <link rel="manifest" href={`${basePath}/static/favicons/site.webmanifest`} />
      <link
        rel="mask-icon"
        href={`${basePath}/static/favicons/safari-pinned-tab.svg`}
        color="#5bbad5"
      />
      <meta name="msapplication-TileColor" content="#111110" />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#fdfdfc" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#111110" />
      <meta name="naver-site-verification" content="0ada425db4e4b9a7c861e8c88c1d48ce70cbfebd" />
      <meta name="google-site-verification" content="ZJthunR7XCOFljAbLghEzFHVvWMx9lS92762coqDCuw" />
      <link rel="alternate" type="application/rss+xml" href={`${basePath}/feed.xml`} />
      <Script
        src="https://cloud.umami.is/script.js"
        data-website-id="d33b0949-5629-4042-b086-c48f745e636d"
      />
      <body className="min-h-screen bg-[var(--gray-100)] text-[var(--gray-1200)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdScript({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': `${siteUrl}#website`,
              name: siteMetadata.title,
              alternateName: ['Justart-dev Blog', 'Justart-dev 개발 아카이브', 'justart-dev'],
              url: siteUrl,
              description: siteMetadata.description,
              inLanguage: siteMetadata.language,
              publisher: {
                '@id': `${siteUrl}#publisher`,
              },
              sameAs,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdScript({
              '@context': 'https://schema.org',
              '@type': 'Person',
              '@id': `${siteUrl}#publisher`,
              name: siteMetadata.author,
              alternateName: ['justart-dev', 'Justart-dev'],
              url: siteUrl,
              image: `${siteUrl}${siteMetadata.siteLogo}`,
              jobTitle: 'Web Developer',
              hasOccupation: {
                '@type': 'Occupation',
                name: 'Product Engineer',
              },
              sameAs,
            }),
          }}
        />
        <ThemeProviders>
          <TranslationProvider>
            <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} />
            <SearchProvider searchConfig={siteMetadata.search as SearchConfig}>
              <div className="site-shell relative isolate flex min-h-screen flex-col overflow-x-clip">
                <Header />
                <div aria-hidden className="h-14 sm:hidden" />
                <main className="mb-auto flex-1">
                  <SectionContainer>{children}</SectionContainer>
                </main>
                <Footer />
              </div>
            </SearchProvider>
          </TranslationProvider>
        </ThemeProviders>
      </body>
    </html>
  )
}
