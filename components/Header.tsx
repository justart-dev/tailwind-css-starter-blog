'use client'

import { usePathname } from 'next/navigation'
import siteMetadata from '@/data/siteMetadata'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import LanguageSelector from './LanguageSelector'
import { headerNavLinks } from 'app/headerNavLinks'

const Header = () => {
  const pathname = usePathname()
  const navLinks = headerNavLinks.filter((link) => link.href !== '/')

  const isActive = (href: string) => {
    if (href.startsWith('http')) return false
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header
      className={`${
        siteMetadata.stickyNav ? 'fixed inset-x-0 top-0 z-40 sm:sticky' : 'relative z-40'
      } w-full bg-[var(--gray-100)] sm:bg-[var(--gray-100)]/90 sm:backdrop-blur-md`}
    >
      <div className="mx-auto flex h-14 w-full max-w-[688px] items-center justify-between gap-4 px-6">
        <Link
          href="/"
          aria-label={`${siteMetadata.headerTitle} home`}
          className="shrink-0 text-[15px] font-medium tracking-[-0.015em] text-[var(--gray-1200)] transition-opacity duration-150 hover:opacity-75"
        >
          Justart-dev
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 sm:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.title}
                href={link.href}
                className={`rounded-md px-2.5 py-1.5 text-[14px] transition-colors duration-150 ${
                  active
                    ? 'font-medium text-[var(--gray-1200)]'
                    : 'text-[var(--gray-1100)] hover:bg-[var(--gray-300)] hover:text-[var(--gray-1200)]'
                }`}
              >
                {link.title}
              </Link>
            )
          })}

          <div className="ml-2 flex items-center gap-0.5 border-l border-[var(--gray-400)] pl-2">
            <SearchButton />
            <LanguageSelector />
            <ThemeSwitch />
          </div>
        </nav>

        <div className="flex items-center gap-1 sm:hidden">
          <SearchButton />
          <ThemeSwitch />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

export default Header
