'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from './Link'
import LanguageSelector from './LanguageSelector'
import { headerNavLinks } from 'app/headerNavLinks'

const MobileNav = () => {
  const [navShow, setNavShow] = useState(false)
  const [mounted, setMounted] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!navShow) return

    const scrollY = window.scrollY
    const body = document.body
    const previous = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      overflow: body.style.overflow,
    }

    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setNavShow(false)
    }
    document.addEventListener('keydown', onKeyDown)
    panelRef.current?.focus()

    return () => {
      body.style.position = previous.position
      body.style.top = previous.top
      body.style.left = previous.left
      body.style.right = previous.right
      body.style.overflow = previous.overflow
      window.scrollTo({ top: scrollY, behavior: 'instant' })
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [navShow])

  return (
    <>
      <button
        aria-label="Toggle Menu"
        onClick={() => setNavShow(true)}
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--gray-1100)] transition-colors duration-150 hover:bg-[var(--gray-300)] hover:text-[var(--gray-1200)] sm:hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <line x1="4" y1="8" x2="20" y2="8" />
          <line x1="4" y1="16" x2="20" y2="16" />
        </svg>
      </button>

      {mounted &&
        navShow &&
        createPortal(
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            tabIndex={-1}
            className="fixed top-0 left-0 z-70 flex h-[100dvh] w-full flex-col overscroll-contain bg-[var(--gray-100)] px-6 pt-3 pb-8 outline-none"
          >
            <div className="flex h-11 shrink-0 items-center justify-end">
              <button
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--gray-1100)] transition-colors duration-150 hover:bg-[var(--gray-300)] hover:text-[var(--gray-1200)]"
                aria-label="Close Menu"
                onClick={() => setNavShow(false)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[18px] w-[18px]"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <nav className="mt-4 flex flex-1 flex-col justify-center gap-1.5 overflow-y-auto overscroll-contain">
              {headerNavLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="flex w-full items-center justify-center rounded-lg px-3 py-[14px] text-center text-[22px] font-medium tracking-[-0.02em] text-[var(--gray-1200)] transition-colors duration-150 hover:bg-[var(--gray-300)]"
                  onClick={() => setNavShow(false)}
                >
                  {link.title}
                </Link>
              ))}
            </nav>

            <div className="mt-6 flex shrink-0 items-center justify-between border-t border-[var(--gray-400)] pt-5 text-[14px] text-[var(--gray-1000)]">
              <span>Language</span>
              <LanguageSelector direction="up" />
            </div>
          </div>,
          document.body
        )}
    </>
  )
}

export default MobileNav
