'use client'

import { Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react'
import { disableBodyScroll, enableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock'
import { Fragment, useState, useEffect, useRef } from 'react'
import Link from './Link'
import LanguageSelector from './LanguageSelector'
import { headerNavLinks } from 'app/headerNavLinks'

const MobileNav = () => {
  const [navShow, setNavShow] = useState(false)
  const navRef = useRef(null)

  const onToggleNav = () => {
    setNavShow((status) => {
      if (status) {
        enableBodyScroll(navRef.current)
      } else {
        disableBodyScroll(navRef.current)
      }
      return !status
    })
  }

  useEffect(() => {
    return clearAllBodyScrollLocks
  })

  return (
    <>
      <button
        aria-label="Toggle Menu"
        onClick={onToggleNav}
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

      <Transition appear show={navShow} as={Fragment} unmount={false}>
        <Dialog as="div" onClose={onToggleNav} unmount={false}>
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-150"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            unmount={false}
          >
            <div className="fixed inset-0 z-60 bg-black/25 backdrop-blur-xs" />
          </TransitionChild>

          <TransitionChild
            as={Fragment}
            enter="transition ease-out duration-200 transform"
            enterFrom="opacity-0 -translate-y-2"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-120 transform"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 -translate-y-2"
            unmount={false}
          >
            <DialogPanel className="fixed inset-0 z-70 flex flex-col bg-[var(--gray-100)] px-6 pt-3 pb-8">
              <div className="flex h-11 shrink-0 items-center justify-between">
                <Link
                  href="/"
                  onClick={onToggleNav}
                  className="text-[16px] font-medium tracking-[-0.015em] text-[var(--gray-1200)]"
                >
                  Justart-dev
                </Link>
                <button
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--gray-1100)] transition-colors duration-150 hover:bg-[var(--gray-300)] hover:text-[var(--gray-1200)]"
                  aria-label="Close Menu"
                  onClick={onToggleNav}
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

              <nav
                ref={navRef}
                className="mt-4 flex flex-1 flex-col justify-center gap-1.5 overflow-y-auto"
              >
                {headerNavLinks.map((link) => (
                  <Link
                    key={link.title}
                    href={link.href}
                    className="flex w-full items-center justify-center rounded-lg px-3 py-[14px] text-center text-[22px] font-medium tracking-[-0.02em] text-[var(--gray-1200)] transition-colors duration-150 hover:bg-[var(--gray-300)]"
                    onClick={onToggleNav}
                  >
                    {link.title}
                  </Link>
                ))}
              </nav>

              <div className="mt-6 flex shrink-0 items-center justify-between border-t border-[var(--gray-400)] pt-5 text-[14px] text-[var(--gray-1000)]">
                <span>Language</span>
                <LanguageSelector />
              </div>
            </DialogPanel>
          </TransitionChild>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileNav
