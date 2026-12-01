import { ReactNode } from 'react'
import { slug as slugger } from 'github-slugger'
import Link from '@/components/Link'
import { CoreContent, allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import { allBlogs } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'

const postDateTemplate: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

interface LayoutProps {
  content: CoreContent<Blog>
  children: ReactNode
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
}

const RELATED_POST_COUNT = 3
const MAX_ADJACENT_PICKS = 1

function categoryOf(path: string) {
  return path.split('/')[1] ?? ''
}

function stableHash(value: string) {
  let hash = 0
  for (let index = 0; index < value.length; index++) {
    hash = (hash * 31 + value.charCodeAt(index)) | 0
  }
  return Math.abs(hash)
}

function findRelatedPosts(slug: string, tags: string[], adjacentPaths: Set<string>) {
  const tagSet = new Set(tags)
  const scored = allCoreContent(sortPosts(allBlogs))
    .filter((post) => post.slug !== slug && post.draft !== true)
    .map((post) => ({
      post,
      shared: (post.tags || []).filter((tag) => tagSet.has(tag)).length,
      adjacent: adjacentPaths.has(post.path),
      sameCategory: categoryOf(post.path) === categoryOf(slug),
      spread: stableHash(`${slug}:${post.path}`),
    }))

  const byDate = (a: { post: { date: string } }, b: { post: { date: string } }) =>
    new Date(b.post.date).getTime() - new Date(a.post.date).getTime()

  const tagMatches = scored
    .filter((entry) => entry.shared > 0)
    .sort(
      (a, b) =>
        b.shared - a.shared ||
        Number(a.adjacent) - Number(b.adjacent) ||
        Number(b.sameCategory) - Number(a.sameCategory) ||
        byDate(a, b)
    )

  const filler = scored
    .filter((entry) => entry.shared === 0 && !entry.adjacent)
    .sort((a, b) => Number(b.sameCategory) - Number(a.sameCategory) || a.spread - b.spread)

  const picks = [
    ...tagMatches.filter((entry) => !entry.adjacent),
    ...tagMatches.filter((entry) => entry.adjacent).slice(0, MAX_ADJACENT_PICKS),
    ...filler,
  ]

  return picks.slice(0, RELATED_POST_COUNT).map((entry) => entry.post)
}

export default function PostLayout({ content, children, next, prev }: LayoutProps) {
  const { slug, date, title, summary, tags } = content
  const adjacentPaths = new Set([prev?.path, next?.path].filter(Boolean) as string[])
  const related = findRelatedPosts(slug, (tags as string[] | undefined) ?? [], adjacentPaths)
  const formattedDate = new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)

  return (
    <article className="pt-10 pb-4 sm:pt-14">
      <ScrollTopAndComment />

      <div className="mb-8">
        <Link
          href="/blog"
          className="text-[14px] text-[var(--gray-1000)] transition-colors duration-150 hover:text-[var(--gray-1200)]"
        >
          ← Blog
        </Link>
      </div>

      <header className="border-b border-[var(--gray-400)] pb-8">
        <h1 className="text-[24px] leading-[1.3] font-semibold tracking-[-0.025em] text-[var(--gray-1200)] sm:text-[28px]">
          {title}
        </h1>
        {summary && (
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--gray-1100)]">{summary}</p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-[var(--gray-1000)]">
          <time dateTime={date} className="tabular-nums" suppressHydrationWarning>
            {formattedDate}
          </time>
          {tags && tags.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tags/${slugger(tag)}`}
                    className="transition-colors duration-150 hover:text-[var(--gray-1200)]"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </header>

      <div className="prose dark:prose-invert max-w-none py-8">{children}</div>

      <footer className="mt-8 space-y-10 border-t border-[var(--gray-400)] pt-8">
        {siteMetadata.comments && (
          <div className="border-b border-[var(--gray-400)] pb-8" id="comment">
            <Comments slug={slug} />
          </div>
        )}

        {(prev || next) && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              {prev && (
                <Link
                  href={`/${prev.path}`}
                  className="list-row block no-underline"
                  aria-label={`Previous post: ${prev.title}`}
                >
                  <span className="block text-[13px] text-[var(--gray-900)]">← Previous</span>
                  <span className="mt-0.5 block text-[14px] font-medium text-[var(--gray-1200)]">
                    {prev.title}
                  </span>
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              {next && (
                <Link
                  href={`/${next.path}`}
                  className="list-row block no-underline"
                  aria-label={`Next post: ${next.title}`}
                >
                  <span className="block text-[13px] text-[var(--gray-900)]">Next →</span>
                  <span className="mt-0.5 block text-[14px] font-medium text-[var(--gray-1200)]">
                    {next.title}
                  </span>
                </Link>
              )}
            </div>
          </div>
        )}

        {related.length > 0 && (
          <div className="border-t border-[var(--gray-400)] pt-8">
            <h2 className="text-[15px] font-medium text-[var(--gray-1200)]">Keep reading</h2>
            <ul className="mt-3 flex flex-col gap-0.5">
              {related.map((post) => (
                <li key={post.slug}>
                  <Link href={`/${post.path}`} className="list-row block no-underline">
                    <div className="text-[15px] font-medium text-[var(--gray-1200)]">
                      {post.title}
                    </div>
                    {post.summary && (
                      <p className="mt-0.5 line-clamp-2 text-[14px] leading-relaxed text-[var(--gray-1100)]">
                        {post.summary}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </footer>
    </article>
  )
}
