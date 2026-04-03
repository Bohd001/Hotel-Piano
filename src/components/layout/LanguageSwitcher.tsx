'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useLocale } from 'next-intl'
import { cn } from '@/lib/utils'

export function LanguageSwitcher({ locale }: { locale: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const currentLocale = useLocale()

  const switchLocale = (newLocale: string) => {
    if (newLocale === currentLocale) return
    // Strip current locale prefix, add new one
    let newPath = pathname
    if (pathname.startsWith(`/${currentLocale}`)) {
      newPath = pathname.slice(`/${currentLocale}`.length) || '/'
    }
    router.push(`/${newLocale}${newPath}`)
  }

  const labels: Record<string, string> = { uk: 'УКР', en: 'ENG' }

  return (
    <div className="flex items-center gap-1 border border-gold-500/20 rounded-sm overflow-hidden">
      {['uk', 'en'].map((lang) => (
        <button
          key={lang}
          onClick={() => switchLocale(lang)}
          className={cn(
            'px-2.5 py-1 font-sans text-[10px] tracking-[0.15em] uppercase transition-all duration-300',
            locale === lang
              ? 'bg-gold-500/20 text-gold-400'
              : 'text-ivory-400 hover:text-ivory-100'
          )}
        >
          {labels[lang]}
        </button>
      ))}
    </div>
  )
}
