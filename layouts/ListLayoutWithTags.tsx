'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import tagData from 'app/tag-data.json'

interface PaginationProps {
  totalPages: number
  currentPage: number
}

interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  eyebrow?: string
  description?: string
  totalPostCount?: number
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function formatCompactDate(dateString: string) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return dateString
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}.${month}.${day}`
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname.replace(/^\//, '').replace(/\/page\/\d+$/, '')
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <nav aria-label="Pagination" className="mt-10 border-t border-[var(--gray-400)] pt-6">
      <div className="flex items-center justify-between gap-4 text-[14px]">
        <div className="flex-1">
          {prevPage ? (
            <Link
              href={
                currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`
              }
              rel="prev"
              className="text-[var(--gray-1100)] transition-colors duration-150 hover:text-[var(--gray-1200)]"
            >
              ← Previous
            </Link>
          ) : (
            <span className="text-[var(--gray-800)]">← Previous</span>
          )}
        </div>

        <span className="text-[13px] text-[var(--gray-900)] tabular-nums">
          {currentPage} / {totalPages}
        </span>

        <div className="flex-1 text-right">
          {nextPage ? (
            <Link
              href={`/${basePath}/page/${currentPage + 1}`}
              rel="next"
              className="text-[var(--gray-1100)] transition-colors duration-150 hover:text-[var(--gray-1200)]"
            >
              Next →
            </Link>
          ) : (
            <span className="text-[var(--gray-800)]">Next →</span>
          )}
        </div>
      </div>
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  description = '개발 과정에서 마주친 고민과 작은 배움, 프로젝트의 흐름을 차분히 기록합니다.',
  totalPostCount,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = usePathname()
  const allPostCount = totalPostCount ?? posts.length
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])

  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts
  const currentTagSlug = pathname.includes('/tags/') ? decodeURI(pathname.split('/tags/')[1]) : ''

  return (
    <div className="pt-12 pb-4 sm:pt-16">
      <header>
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--gray-1200)] sm:text-[24px]">
          {title}
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[var(--gray-1100)]">{description}</p>
      </header>

      {/* Topic Filter Strip (wraps so every topic stays visible without horizontal scroll) */}
      <nav aria-label="Filter by topic" className="mt-6">
        <div className="flex flex-wrap items-center gap-1 border-b border-[var(--gray-400)] pb-3">
          <Link
            href="/blog"
            className={`rounded-md px-2.5 py-1 text-[13px] transition-colors duration-150 ${
              !pathname.includes('/tags/')
                ? 'bg-[var(--gray-300)] font-medium text-[var(--gray-1200)]'
                : 'text-[var(--gray-1000)] hover:bg-[var(--gray-300)] hover:text-[var(--gray-1200)]'
            }`}
            aria-label="View all posts"
          >
            All <span className="tabular-nums opacity-70">{allPostCount}</span>
          </Link>
          {sortedTags.map((t) => {
            const active = currentTagSlug === slug(t)
            return (
              <Link
                key={t}
                href={`/tags/${slug(t)}`}
                className={`rounded-md px-2.5 py-1 text-[13px] transition-colors duration-150 ${
                  active
                    ? 'bg-[var(--gray-300)] font-medium text-[var(--gray-1200)]'
                    : 'text-[var(--gray-1000)] hover:bg-[var(--gray-300)] hover:text-[var(--gray-1200)]'
                }`}
                aria-label={`View posts tagged ${t}`}
              >
                {t} <span className="tabular-nums opacity-70">{tagCounts[t]}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Post List */}
      <section className="mt-6">
        <ul className="flex flex-col gap-1">
          {displayPosts.map((post) => {
            const { path, date, title: postTitle, summary } = post
            return (
              <li key={path}>
                <article>
                  <Link href={`/${path}`} className="list-row block no-underline">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h2 className="text-[15px] font-medium text-[var(--gray-1200)]">
                        {postTitle}
                      </h2>
                      <time
                        dateTime={date}
                        className="shrink-0 text-[13px] text-[var(--gray-900)] tabular-nums"
                        suppressHydrationWarning
                      >
                        {formatCompactDate(date)}
                      </time>
                    </div>
                    {summary && (
                      <p className="mt-1 text-[14px] leading-relaxed text-[var(--gray-1100)]">
                        {summary}
                      </p>
                    )}
                  </Link>
                </article>
              </li>
            )
          })}
        </ul>

        {pagination && pagination.totalPages > 1 && (
          <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
        )}
      </section>
    </div>
  )
}
