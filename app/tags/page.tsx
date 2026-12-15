import { slug } from 'github-slugger'
import Link from '@/components/Link'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'
import siteMetadata from '@/data/siteMetadata'
import { jsonLdScript } from 'lib/jsonLd'

export const metadata = genPageMetadata({
  title: 'Tags',
  description: '블로그에서 다루는 주제를 태그별로 모아볼 수 있는 Justart-dev 태그 인덱스.',
  path: '/tags',
  markdownPath: '/tags.md',
})

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])
  const collectionDescription =
    '블로그에서 다루는 주제를 태그 기준으로 모아볼 수 있는 인덱스입니다.'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Tags',
            url: `${siteMetadata.siteUrl}/tags`,
            description: collectionDescription,
            isPartOf: {
              '@type': 'WebSite',
              name: siteMetadata.title,
              url: siteMetadata.siteUrl,
            },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: sortedTags.slice(0, 20).map((tag, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: `${siteMetadata.siteUrl}/tags/${encodeURIComponent(tag)}`,
                name: tag,
              })),
            },
          }),
        }}
      />

      <div className="pt-12 pb-4 sm:pt-16">
        <header className="border-b border-[var(--gray-400)] pb-6">
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--gray-1200)] sm:text-[24px]">
            Tags
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--gray-1100)]">
            블로그에서 다루는 주제를 태그 기준으로 모아봅니다.
          </p>
        </header>

        <section className="mt-6">
          {tagKeys.length === 0 ? (
            <div className="text-[14px] text-[var(--gray-1000)]">No tags found.</div>
          ) : (
            <ul className="flex flex-col">
              {sortedTags.map((tag, index) => (
                <li key={tag}>
                  <Link
                    href={`/tags/${slug(tag)}`}
                    className="group flex items-center gap-3 py-2 no-underline"
                  >
                    <span className="w-5 shrink-0 text-[12px] text-[var(--gray-800)] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[15px] font-medium text-[var(--gray-1100)] transition-colors duration-150 group-hover:text-[var(--gray-1200)]">
                      {tag}
                    </span>
                    <span
                      aria-hidden
                      className="min-w-6 flex-1 border-b border-dotted border-[var(--gray-700)]"
                    />
                    <span className="text-[13px] text-[var(--gray-900)] tabular-nums">
                      {tagCounts[tag]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}
