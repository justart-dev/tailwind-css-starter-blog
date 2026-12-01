'use client'

import { Fragment, useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'

const Sun = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    style={{ width: '1rem', height: '1rem', flexShrink: 0 }}
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
)

const Moon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    style={{ width: '1rem', height: '1rem', flexShrink: 0 }}
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
)

const Monitor = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    style={{ width: '1rem', height: '1rem', flexShrink: 0 }}
  >
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
)

const Blank = () => <span className="inline-block h-4 w-4" />

const ThemeSwitch = () => {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  useEffect(() => setMounted(true), [])

  return (
    <div className="flex items-center">
      <Menu as="div" className="relative inline-block text-left">
        <MenuButton
          aria-label="Theme switcher"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--gray-1000)] transition-colors duration-150 hover:bg-[var(--gray-300)] hover:text-[var(--gray-1200)]"
        >
          {mounted ? resolvedTheme === 'dark' ? <Moon /> : <Sun /> : <Blank />}
        </MenuButton>

        <Transition
          as={Fragment}
          enter="transition ease-out duration-120"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <MenuItems className="ds-menu absolute right-0 z-50 mt-2 w-32 origin-top-right rounded-lg p-1 focus:outline-hidden">
            {(
              [
                { value: 'light', label: 'Light', icon: <Sun /> },
                { value: 'dark', label: 'Dark', icon: <Moon /> },
                { value: 'system', label: 'System', icon: <Monitor /> },
              ] as const
            ).map((option) => (
              <MenuItem key={option.value}>
                {({ focus }) => (
                  <button
                    onClick={() => setTheme(option.value)}
                    className={`${
                      focus
                        ? 'bg-[var(--gray-300)] text-[var(--gray-1200)]'
                        : 'text-[var(--gray-1100)]'
                    } ${
                      theme === option.value ? 'font-medium text-[var(--gray-1200)]' : ''
                    } flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px] transition-colors duration-100`}
                  >
                    {option.icon}
                    <span>{option.label}</span>
                  </button>
                )}
              </MenuItem>
            ))}
          </MenuItems>
        </Transition>
      </Menu>
    </div>
  )
}

export default ThemeSwitch
