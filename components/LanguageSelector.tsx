'use client'

import { Fragment, useEffect, useState } from 'react'
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'
import { useTranslation, SupportedLanguage } from './TranslationContext'

const languages: { code: SupportedLanguage; label: string; short: string }[] = [
  { code: 'ko', label: '한국어', short: 'KO' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ja', label: '日本語', short: 'JA' },
]

interface LanguageSelectorProps {
  direction?: 'down' | 'up'
}

const LanguageSelector = ({ direction = 'down' }: LanguageSelectorProps) => {
  const [mounted, setMounted] = useState(false)
  const { currentLang, isTranslating, progress, setLanguage } = useTranslation()

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return <span className="inline-block h-8 w-8" />
  }

  const currentLanguage = languages.find((l) => l.code === currentLang)

  return (
    <div className="flex items-center">
      <Menu as="div" className="relative inline-block text-left">
        <MenuButton
          aria-label="Language selector"
          className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md px-2 text-[13px] font-medium text-[var(--gray-1000)] transition-colors duration-150 hover:bg-[var(--gray-300)] hover:text-[var(--gray-1200)]"
          disabled={isTranslating}
        >
          {isTranslating ? (
            <span className="tabular-nums">{progress}%</span>
          ) : (
            <span>{currentLanguage?.short}</span>
          )}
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
          <MenuItems
            className={`ds-menu absolute right-0 z-50 w-32 rounded-lg p-1 focus:outline-hidden ${
              direction === 'up'
                ? 'bottom-full mb-2 origin-bottom-right'
                : 'top-full mt-2 origin-top-right'
            }`}
          >
            {languages.map((lang) => (
              <MenuItem key={lang.code}>
                {({ focus }) => (
                  <button
                    onClick={() => setLanguage(lang.code)}
                    className={`${
                      focus
                        ? 'bg-[var(--gray-300)] text-[var(--gray-1200)]'
                        : 'text-[var(--gray-1100)]'
                    } ${
                      currentLang === lang.code ? 'font-medium text-[var(--gray-1200)]' : ''
                    } flex w-full cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-[13px] transition-colors duration-100`}
                  >
                    <span>{lang.label}</span>
                    {currentLang === lang.code && (
                      <span className="text-[11px] text-[var(--gray-1000)]">✓</span>
                    )}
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

export default LanguageSelector
