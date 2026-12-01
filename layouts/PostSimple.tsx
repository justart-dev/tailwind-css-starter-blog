import { ReactNode } from 'react'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'

interface LayoutProps {
  content: CoreContent<Blog>
  children: ReactNode
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
}

export default function PostSimple({ content, next, prev, children }: LayoutProps) {
  const { slug, date, title } = content

  return (
    <article className="pt-10 pb-4 sm:pt-14">
      <ScrollTopAndComment />
      <header className="border-b border-[var(--gray-400)] pb-8">
        <PageTitle>{title}</PageTitle>
        <time
          dateTime={date}
          className="mt-3 block text-[13px] text-[var(--gray-1000)] tabular-nums"
          suppressHydrationWarning
        >
          {formatDate(date, siteMetadata.locale)}
        </time>
      </header>

      <div className="prose dark:prose-invert max-w-none py-8">{children}</div>

      {siteMetadata.comments && (
        <div className="border-t border-[var(--gray-400)] py-8" id="comment">
          <Comments slug={slug} />
        </div>
      )}

      {(prev || next) && (
        <footer className="border-t border-[var(--gray-400)] pt-6">
          <div className="flex flex-col gap-3 text-[14px] sm:flex-row sm:justify-between">
            {prev && prev.path && (
              <Link
                href={`/${prev.path}`}
                className="text-[var(--gray-1100)] transition-colors duration-150 hover:text-[var(--gray-1200)]"
                aria-label={`Previous post: ${prev.title}`}
              >
                ← {prev.title}
              </Link>
            )}
            {next && next.path && (
              <Link
                href={`/${next.path}`}
                className="text-[var(--gray-1100)] transition-colors duration-150 hover:text-[var(--gray-1200)] sm:ml-auto"
                aria-label={`Next post: ${next.title}`}
              >
                {next.title} →
              </Link>
            )}
          </div>
        </footer>
      )}
    </article>
  )
}
