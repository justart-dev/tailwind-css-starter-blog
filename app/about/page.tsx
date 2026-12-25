import { genPageMetadata } from 'app/seo'
import { aboutSubtitle, devSetup, nowItems } from './aboutData'
import siteMetadata from '@/data/siteMetadata'
import { jsonLdScript } from 'lib/jsonLd'

export const metadata = genPageMetadata({
  title: 'About',
  description: '요즘 하는 일(Now)과 현재 사용 중인 개발 환경(Setup) 정리.',
  path: '/about',
  markdownPath: '/about.md',
})

export default function AboutPage() {
  const siteUrl = siteMetadata.siteUrl

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript({
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            name: 'About',
            url: `${siteUrl}/about`,
            description: '요즘 하는 일(Now)과 현재 사용 중인 개발 환경(Setup) 정리.',
            isPartOf: {
              '@id': `${siteUrl}#website`,
            },
            mainEntity: {
              '@id': `${siteUrl}#publisher`,
            },
          }),
        }}
      />

      <div className="pt-12 pb-4 sm:pt-16">
        <header className="border-b border-[var(--gray-400)] pb-6">
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--gray-1200)] sm:text-[24px]">
            About
          </h1>
          <p className="mt-1.5 text-[15px] text-[var(--gray-1000)]">{aboutSubtitle}</p>
        </header>

        <section className="mt-10">
          <h2 className="text-[15px] font-medium text-[var(--gray-1200)]">Now</h2>
          <ul className="mt-4 space-y-2 text-[14px] leading-relaxed text-[var(--gray-1100)]">
            {nowItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-[15px] font-medium text-[var(--gray-1200)]">Setup</h2>
          <dl className="mt-4 space-y-2 text-[14px] leading-relaxed">
            {devSetup.map((item) => (
              <div key={item.label} className="grid grid-cols-[84px_1fr] gap-x-4">
                <dt className="text-[var(--gray-900)]">{item.label}</dt>
                <dd className="text-[var(--gray-1200)]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  )
}
