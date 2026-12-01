import siteMetadata from '@/data/siteMetadata'
import Link from '@/components/Link'

export default function Footer() {
  return (
    <footer className="site-footer mt-20 pb-14">
      <div className="mx-auto w-full max-w-[688px] px-6">
        <div className="border-t border-[var(--gray-400)] pt-8">
          <p className="text-[14px] leading-relaxed text-[var(--gray-1100)]">
            코드는{' '}
            <Link href={siteMetadata.github} className="inline-link">
              GitHub
            </Link>
            에서, 가벼운 잡담은{' '}
            <Link href={siteMetadata.threads} className="inline-link">
              Threads
            </Link>
            에서 볼 수 있고,{' '}
            <a href={`mailto:${siteMetadata.email}`} className="inline-link">
              Email
            </a>
            로 연락할 수 있습니다.
          </p>

          <div className="mt-5 flex items-center justify-between gap-4 text-[13px] text-[var(--gray-1000)]">
            <span className="tabular-nums">
              © {new Date().getFullYear()} {siteMetadata.author}
            </span>
            <div className="flex items-center gap-4">
              <Link
                href="/feed.xml"
                className="transition-colors duration-150 hover:text-[var(--gray-1200)]"
              >
                RSS
              </Link>
              <Link
                href="/sitemap.xml"
                className="transition-colors duration-150 hover:text-[var(--gray-1200)]"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
