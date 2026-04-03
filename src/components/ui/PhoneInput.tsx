'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

export interface Country {
  code: string   // e.g. "UA"
  dialCode: string // e.g. "+380"
  flag: string   // emoji
  nameUk: string
  nameEn: string
}

export const countries: Country[] = [
  // ── Перша — Україна ──────────────────────────────────
  { code: 'UA', dialCode: '+380', flag: '🇺🇦', nameUk: 'Україна', nameEn: 'Ukraine' },

  // ── Європа ───────────────────────────────────────────
  { code: 'AT', dialCode: '+43',  flag: '🇦🇹', nameUk: 'Австрія', nameEn: 'Austria' },
  { code: 'AL', dialCode: '+355', flag: '🇦🇱', nameUk: 'Албанія', nameEn: 'Albania' },
  { code: 'AD', dialCode: '+376', flag: '🇦🇩', nameUk: 'Андорра', nameEn: 'Andorra' },
  { code: 'BE', dialCode: '+32',  flag: '🇧🇪', nameUk: 'Бельгія', nameEn: 'Belgium' },
  { code: 'BG', dialCode: '+359', flag: '🇧🇬', nameUk: 'Болгарія', nameEn: 'Bulgaria' },
  { code: 'BA', dialCode: '+387', flag: '🇧🇦', nameUk: 'Боснія і Герцеговина', nameEn: 'Bosnia and Herzegovina' },
  { code: 'GB', dialCode: '+44',  flag: '🇬🇧', nameUk: 'Велика Британія', nameEn: 'United Kingdom' },
  { code: 'GR', dialCode: '+30',  flag: '🇬🇷', nameUk: 'Греція', nameEn: 'Greece' },
  { code: 'GE', dialCode: '+995', flag: '🇬🇪', nameUk: 'Грузія', nameEn: 'Georgia' },
  { code: 'DK', dialCode: '+45',  flag: '🇩🇰', nameUk: 'Данія', nameEn: 'Denmark' },
  { code: 'EE', dialCode: '+372', flag: '🇪🇪', nameUk: 'Естонія', nameEn: 'Estonia' },
  { code: 'IE', dialCode: '+353', flag: '🇮🇪', nameUk: 'Ірландія', nameEn: 'Ireland' },
  { code: 'IS', dialCode: '+354', flag: '🇮🇸', nameUk: 'Ісландія', nameEn: 'Iceland' },
  { code: 'ES', dialCode: '+34',  flag: '🇪🇸', nameUk: 'Іспанія', nameEn: 'Spain' },
  { code: 'IT', dialCode: '+39',  flag: '🇮🇹', nameUk: 'Італія', nameEn: 'Italy' },
  { code: 'CY', dialCode: '+357', flag: '🇨🇾', nameUk: 'Кіпр', nameEn: 'Cyprus' },
  { code: 'LV', dialCode: '+371', flag: '🇱🇻', nameUk: 'Латвія', nameEn: 'Latvia' },
  { code: 'LI', dialCode: '+423', flag: '🇱🇮', nameUk: 'Ліхтенштейн', nameEn: 'Liechtenstein' },
  { code: 'LT', dialCode: '+370', flag: '🇱🇹', nameUk: 'Литва', nameEn: 'Lithuania' },
  { code: 'LU', dialCode: '+352', flag: '🇱🇺', nameUk: 'Люксембург', nameEn: 'Luxembourg' },
  { code: 'MT', dialCode: '+356', flag: '🇲🇹', nameUk: 'Мальта', nameEn: 'Malta' },
  { code: 'MD', dialCode: '+373', flag: '🇲🇩', nameUk: 'Молдова', nameEn: 'Moldova' },
  { code: 'MC', dialCode: '+377', flag: '🇲🇨', nameUk: 'Монако', nameEn: 'Monaco' },
  { code: 'DE', dialCode: '+49',  flag: '🇩🇪', nameUk: 'Німеччина', nameEn: 'Germany' },
  { code: 'NO', dialCode: '+47',  flag: '🇳🇴', nameUk: 'Норвегія', nameEn: 'Norway' },
  { code: 'NL', dialCode: '+31',  flag: '🇳🇱', nameUk: 'Нідерланди', nameEn: 'Netherlands' },
  { code: 'PL', dialCode: '+48',  flag: '🇵🇱', nameUk: 'Польща', nameEn: 'Poland' },
  { code: 'PT', dialCode: '+351', flag: '🇵🇹', nameUk: 'Португалія', nameEn: 'Portugal' },
  { code: 'RO', dialCode: '+40',  flag: '🇷🇴', nameUk: 'Румунія', nameEn: 'Romania' },
  { code: 'SM', dialCode: '+378', flag: '🇸🇲', nameUk: 'Сан-Марино', nameEn: 'San Marino' },
  { code: 'RS', dialCode: '+381', flag: '🇷🇸', nameUk: 'Сербія', nameEn: 'Serbia' },
  { code: 'SK', dialCode: '+421', flag: '🇸🇰', nameUk: 'Словаччина', nameEn: 'Slovakia' },
  { code: 'SI', dialCode: '+386', flag: '🇸🇮', nameUk: 'Словенія', nameEn: 'Slovenia' },
  { code: 'TR', dialCode: '+90',  flag: '🇹🇷', nameUk: 'Туреччина', nameEn: 'Turkey' },
  { code: 'HU', dialCode: '+36',  flag: '🇭🇺', nameUk: 'Угорщина', nameEn: 'Hungary' },
  { code: 'FI', dialCode: '+358', flag: '🇫🇮', nameUk: 'Фінляндія', nameEn: 'Finland' },
  { code: 'FR', dialCode: '+33',  flag: '🇫🇷', nameUk: 'Франція', nameEn: 'France' },
  { code: 'HR', dialCode: '+385', flag: '🇭🇷', nameUk: 'Хорватія', nameEn: 'Croatia' },
  { code: 'ME', dialCode: '+382', flag: '🇲🇪', nameUk: 'Чорногорія', nameEn: 'Montenegro' },
  { code: 'CZ', dialCode: '+420', flag: '🇨🇿', nameUk: 'Чехія', nameEn: 'Czech Republic' },
  { code: 'CH', dialCode: '+41',  flag: '🇨🇭', nameUk: 'Швейцарія', nameEn: 'Switzerland' },
  { code: 'SE', dialCode: '+46',  flag: '🇸🇪', nameUk: 'Швеція', nameEn: 'Sweden' },

  // ── Північна Америка ──────────────────────────────────
  { code: 'US', dialCode: '+1',   flag: '🇺🇸', nameUk: 'США', nameEn: 'USA' },
  { code: 'CA', dialCode: '+1',   flag: '🇨🇦', nameUk: 'Канада', nameEn: 'Canada' },
  { code: 'MX', dialCode: '+52',  flag: '🇲🇽', nameUk: 'Мексика', nameEn: 'Mexico' },

  // ── Азія ─────────────────────────────────────────────
  { code: 'AM', dialCode: '+374', flag: '🇦🇲', nameUk: 'Вірменія', nameEn: 'Armenia' },
  { code: 'AZ', dialCode: '+994', flag: '🇦🇿', nameUk: 'Азербайджан', nameEn: 'Azerbaijan' },
  { code: 'IL', dialCode: '+972', flag: '🇮🇱', nameUk: 'Ізраїль', nameEn: 'Israel' },
  { code: 'JP', dialCode: '+81',  flag: '🇯🇵', nameUk: 'Японія', nameEn: 'Japan' },
  { code: 'KR', dialCode: '+82',  flag: '🇰🇷', nameUk: 'Південна Корея', nameEn: 'South Korea' },
  { code: 'CN', dialCode: '+86',  flag: '🇨🇳', nameUk: 'Китай', nameEn: 'China' },
  { code: 'IN', dialCode: '+91',  flag: '🇮🇳', nameUk: 'Індія', nameEn: 'India' },
  { code: 'AE', dialCode: '+971', flag: '🇦🇪', nameUk: 'ОАЕ', nameEn: 'UAE' },
  { code: 'SG', dialCode: '+65',  flag: '🇸🇬', nameUk: 'Сінгапур', nameEn: 'Singapore' },
  { code: 'TH', dialCode: '+66',  flag: '🇹🇭', nameUk: 'Таїланд', nameEn: 'Thailand' },
  { code: 'KZ', dialCode: '+7',   flag: '🇰🇿', nameUk: 'Казахстан', nameEn: 'Kazakhstan' },

  // ── Австралія / Океанія ────────────────────────────────
  { code: 'AU', dialCode: '+61',  flag: '🇦🇺', nameUk: 'Австралія', nameEn: 'Australia' },
  { code: 'NZ', dialCode: '+64',  flag: '🇳🇿', nameUk: 'Нова Зеландія', nameEn: 'New Zealand' },

  // ── Латинська Америка ──────────────────────────────────
  { code: 'BR', dialCode: '+55',  flag: '🇧🇷', nameUk: 'Бразилія', nameEn: 'Brazil' },
  { code: 'AR', dialCode: '+54',  flag: '🇦🇷', nameUk: 'Аргентина', nameEn: 'Argentina' },

  // ── Африка ────────────────────────────────────────────
  { code: 'ZA', dialCode: '+27',  flag: '🇿🇦', nameUk: 'Південна Африка', nameEn: 'South Africa' },
  { code: 'EG', dialCode: '+20',  flag: '🇪🇬', nameUk: 'Єгипет', nameEn: 'Egypt' },
]

interface PhoneInputProps {
  value: string
  onChange: (value: string) => void
  hasError?: boolean
  locale: string
}

export function PhoneInput({ value, onChange, hasError, locale }: PhoneInputProps) {
  const [dialCode, setDialCode] = useState('+380')
  const [number, setNumber] = useState('')
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')

  const selected = countries.find(c => c.dialCode === dialCode && c.code === (dialCode === '+380' ? 'UA' : countries.find(x => x.dialCode === dialCode)?.code)) ?? countries[0]

  const filtered = countries.filter(c => {
    const q = search.toLowerCase()
    return (
      c.dialCode.includes(q) ||
      c.nameUk.toLowerCase().includes(q) ||
      c.nameEn.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q)
    )
  })

  const handleSelect = (country: Country) => {
    setDialCode(country.dialCode)
    setOpen(false)
    setSearch('')
    onChange(`${country.dialCode}${number}`)
  }

  const handleNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const n = e.target.value.replace(/[^\d\s\-()]/g, '')
    setNumber(n)
    onChange(`${dialCode}${n}`)
  }

  const inputBase = cn(
    'h-11 bg-ivory-50 border font-sans text-sm text-navy-900',
    'focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-colors',
    hasError ? 'border-red-400' : 'border-ivory-300 hover:border-charcoal-400'
  )

  return (
    <div className="relative flex" style={{ isolation: 'isolate' }}>
      {/* Country selector button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          inputBase,
          'flex items-center gap-1.5 px-3 border-r-0 shrink-0 min-w-[90px]',
          'rounded-none cursor-pointer'
        )}
      >
        <span className="text-base leading-none">{selected.flag}</span>
        <span className="font-sans text-xs text-charcoal-500">{selected.dialCode}</span>
        <svg className={cn('h-3 w-3 text-charcoal-400 transition-transform', open && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Number input */}
      <input
        type="tel"
        value={number}
        onChange={handleNumber}
        placeholder={locale === 'uk' ? 'Номер телефону' : 'Phone number'}
        className={cn(inputBase, 'flex-1 px-3')}
      />

      {/* Dropdown */}
      {open && (
        <div className="absolute top-full left-0 z-[9999] w-72 bg-white border border-ivory-300 shadow-xl max-h-72 flex flex-col">
          {/* Search */}
          <div className="p-2 border-b border-ivory-200">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={locale === 'uk' ? 'Пошук країни...' : 'Search country...'}
              className="w-full h-8 px-3 text-sm font-sans border border-ivory-300 focus:outline-none focus:border-gold-500"
              autoFocus
            />
          </div>
          {/* List */}
          <div className="overflow-y-auto flex-1">
            {filtered.map((country) => (
              <button
                key={country.code}
                type="button"
                onClick={() => handleSelect(country)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-ivory-100 transition-colors',
                  country.code === selected.code && 'bg-gold-500/10'
                )}
              >
                <span className="text-base shrink-0">{country.flag}</span>
                <span className="font-sans text-sm text-navy-900 truncate">
                  {locale === 'uk' ? country.nameUk : country.nameEn}
                </span>
                <span className="font-sans text-xs text-charcoal-400 ml-auto shrink-0">
                  {country.dialCode}
                </span>
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="px-3 py-4 text-sm text-charcoal-400 font-sans text-center">
                {locale === 'uk' ? 'Не знайдено' : 'Not found'}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
