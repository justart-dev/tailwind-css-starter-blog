import { genPageMetadata } from 'app/seo'
import { categories } from './linkData'
import siteMetadata from '@/data/siteMetadata'
import { jsonLdScript } from 'lib/jsonLd'

export const metadata = genPageMetadata({
  title: '추천 링크 모음',
  description: '디자인 리소스, 개발 도구, 모바일 앱 출시 등 유용한 링크 모음',
  path: '/myPicks',
  markdownPath: '/myPicks.md',
})

function getSourceLabel(url: string) {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, '')
    if (host === 'github.com') {
      const repoPath = parsed.pathname.replace(/^\/|\/$/g, '')
      return repoPath ? `@${repoPath}` : host
    }
    return host
  } catch {
    return url
  }
}

export default function LinkCollection() {
  const links = categories.flatMap((category) =>
    category.links.map((link) => ({ ...link, category: category.title }))
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'My Picks',
            url: `${siteMetadata.siteUrl}/myPicks`,
            description: '디자인 리소스, 개발 도구, 모바일 앱 출시 등 유용한 링크 모음',
            isPartOf: {
              '@type': 'WebSite',
              name: siteMetadata.title,
              url: siteMetadata.siteUrl,
            },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: links.map((link, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: link.url,
                name: link.name,
                description: link.description,
                item: {
                  '@type': 'WebPage',
                  name: link.name,
                  url: link.url,
                  description: link.description,
                  about: link.category,
                },
              })),
            },
          }),
        }}
      />

      <div className="pt-12 pb-4 sm:pt-16">
        <header>
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--gray-1200)] sm:text-[24px]">
            My Picks
            <span className="sr-only"> 추천 링크 모음</span>
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--gray-1100)]">
            작업하다가 자주 다시 찾게 되는 링크들만 조용히 모아둔 개인 컬렉션입니다.
          </p>
        </header>

        <nav aria-label="My Picks categories" className="mt-6">
          <div className="flex flex-wrap items-center gap-1 border-b border-[var(--gray-400)] pb-3">
            {categories.map((category) => (
              <a
                key={category.title}
                href={`#${encodeURIComponent(category.title)}`}
                className="rounded-md px-2.5 py-1 text-[13px] text-[var(--gray-1000)] transition-colors duration-150 hover:bg-[var(--gray-300)] hover:text-[var(--gray-1200)]"
              >
                {category.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="mt-10 space-y-10">
          {categories.map((category, index) => (
            <section
              key={category.title}
              id={encodeURIComponent(category.title)}
              className={`scroll-mt-24 ${
                index !== 0 ? 'border-t border-[var(--gray-400)] pt-9' : ''
              }`}
            >
              <div className="grid gap-3 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-8">
                <div className="lg:sticky lg:top-[76px] lg:self-start">
                  <h2 className="text-[12px] font-semibold tracking-[0.12em] text-[var(--gray-1200)] uppercase">
                    {category.title}
                  </h2>
                  <span className="mt-1 block text-[12px] text-[var(--gray-800)] tabular-nums">
                    {category.links.length} links
                  </span>
                </div>

                <div className="min-w-0">
                  <ul className="flex flex-col gap-0.5">
                    {category.links.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="list-row block no-underline"
                        >
                          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                            <span className="text-[15px] font-medium text-[var(--gray-1200)]">
                              {link.name}
                            </span>
                            <span className="truncate text-[13px] text-[var(--gray-900)]">
                              {getSourceLabel(link.url)}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[14px] leading-relaxed text-[var(--gray-1100)]">
                            {link.description}
                          </p>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
