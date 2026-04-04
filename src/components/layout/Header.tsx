'use client'

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { LanguageSwitcher } from './LanguageSwitcher'

const navKeys = ['rooms', 'about', 'contact'] as const

export function Header({ locale }: { locale: string }) {
  const t = useTranslations('nav')
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // With localePrefix: 'always', home is /{locale}
  const isHomePage = pathname === `/${locale}` || pathname === `/${locale}/`

  const isActive = (key: string) => pathname.includes(`/${key}`)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-600',
        scrolled || menuOpen || !isHomePage
          ? 'bg-navy-950/95 backdrop-blur-md border-b border-gold-500/10 py-3'
          : 'bg-transparent py-6'
      )}
    >
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex flex-col leading-none">
            <span className="font-serif text-xl lg:text-2xl text-ivory-100 tracking-wide group-hover:text-gold-400 transition-colors duration-300">
              Hotel Piano
            </span>
            <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-gold-500 mt-0.5">
              Est. 2020
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navKeys.map((key) => (
              <Link
                key={key}
                href={`/${key}`}
                className={cn(
                  'font-sans text-[11px] tracking-[0.2em] uppercase transition-colors duration-300',
                  isActive(key) ? 'text-gold-400' : 'text-ivory-300 hover:text-ivory-100'
                )}
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+380735855455"
              className="hidden lg:block font-sans text-[11px] tracking-[0.15em] text-ivory-300 hover:text-gold-400 transition-colors duration-300"
            >
              +38 073 585 54 55
            </a>
            <LanguageSwitcher locale={locale} />

            <Link
              href="/contact"
              className={cn(
                'hidden lg:inline-flex items-center h-9 px-6',
                'font-sans text-[10px] tracking-[0.2em] uppercase',
                'border border-gold-500/70 text-gold-400 hover:bg-gold-500 hover:text-navy-900',
                'transition-all duration-300'
              )}
            >
              {t('book')}
            </Link>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden flex flex-col gap-1.5 p-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span className={cn('block h-px w-6 bg-ivory-100 transition-all duration-300', menuOpen && 'rotate-45 translate-y-2')} />
              <span className={cn('block h-px w-6 bg-ivory-100 transition-all duration-300', menuOpen && 'opacity-0')} />
              <span className={cn('block h-px w-6 bg-ivory-100 transition-all duration-300', menuOpen && '-rotate-45 -translate-y-2')} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={cn('lg:hidden overflow-hidden transition-all duration-400 ease-luxury', menuOpen ? 'max-h-96 pt-6 pb-4' : 'max-h-0')}>
          <nav className="flex flex-col gap-4 border-t border-gold-500/10 pt-4">
            {navKeys.map((key) => (
              <Link
                key={key}
                href={`/${key}`}
                className="font-sans text-[11px] tracking-[0.2em] uppercase text-ivory-300 hover:text-gold-400 transition-colors"
              >
                {t(key)}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center h-10 border border-gold-500/70 text-gold-400 font-sans text-[10px] tracking-[0.2em] uppercase hover:bg-gold-500 hover:text-navy-900 transition-all"
            >
              {t('book')}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
