import Link from '@/components/Link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

const recoveryLinks = [
  { href: '/blog', label: 'Blog' },
  { href: '/tags', label: 'Tags' },
  { href: '/myPicks', label: 'MyPicks' },
  { href: '/sitemap.xml', label: 'Sitemap' },
  { href: '/feed.xml', label: 'RSS' },
]

export default function NotFound() {
  return (
    <div className="pt-16 pb-8 sm:pt-24">
      <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--gray-1200)]">404</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--gray-1100)]">
        요청하신 페이지를 찾을 수 없습니다. 주소가 변경되었거나 삭제된 글일 수 있습니다.
      </p>

      <div className="mt-6">
        <Link href="/" className="inline-link text-[15px] font-medium">
          홈으로 돌아가기
        </Link>
      </div>

      <div className="mt-10 border-t border-[var(--gray-400)] pt-6">
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[14px]">
          {recoveryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[var(--gray-1000)] transition-colors duration-150 hover:text-[var(--gray-1200)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
