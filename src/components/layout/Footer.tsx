import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { hotelConfig } from '@/data/hotel'

export function Footer({ locale }: { locale: string }) {
  const t = useTranslations()
  const year = new Date().getFullYear()
  const hotelName = locale === 'uk' ? hotelConfig.nameUk : hotelConfig.nameEn

  return (
    <footer className="bg-navy-950 border-t border-gold-500/10">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl text-ivory-100">
                {hotelName}
              </span>
            </Link>
            <p className="mt-3 font-sans text-xs tracking-[0.25em] uppercase text-gold-500">
              {t('footer.tagline')}
            </p>
            <p className="mt-4 font-sans text-sm text-charcoal-400 leading-relaxed max-w-sm">
              {locale === 'uk'
                ? 'Розкішні номери та бездоганний сервіс для найвимогливіших гостей.'
                : 'Luxury rooms and impeccable service for the most discerning guests.'}
            </p>

            {/* Social links */}
            {(hotelConfig.social.instagram || hotelConfig.social.telegram || hotelConfig.social.vk) && (
              <div className="mt-6 flex gap-4">
                {hotelConfig.social.instagram && (
                  <a
                    href={`https://instagram.com/${hotelConfig.social.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-charcoal-400 hover:text-gold-400 transition-colors"
                    aria-label="Instagram"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                )}
                {hotelConfig.social.telegram && (
                  <a
                    href={`https://t.me/${hotelConfig.social.telegram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-charcoal-400 hover:text-gold-400 transition-colors"
                    aria-label="Telegram"
                  >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div>
            <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-gold-500 mb-4">
              {locale === 'uk' ? 'Навігація' : 'Navigation'}
            </p>
            <ul className="space-y-2.5">
              {[
                { href: '/', labelUk: 'Головна', labelEn: 'Home' },
                { href: '/rooms', labelUk: 'Номери', labelEn: 'Rooms' },
                { href: '/gallery', labelUk: 'Галерея', labelEn: 'Gallery' },
                { href: '/about', labelUk: 'Про готель', labelEn: 'About' },
                { href: '/contact', labelUk: 'Контакти', labelEn: 'Contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-charcoal-400 hover:text-ivory-200 transition-colors duration-300"
                  >
                    {locale === 'uk' ? item.labelUk : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-gold-500 mb-4">
              {locale === 'uk' ? 'Контакти' : 'Contacts'}
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${hotelConfig.phone}`}
                  className="font-sans text-sm text-charcoal-400 hover:text-ivory-200 transition-colors block"
                >
                  {hotelConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${hotelConfig.email}`}
                  className="font-sans text-sm text-charcoal-400 hover:text-ivory-200 transition-colors block"
                >
                  {hotelConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={hotelConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-charcoal-400 hover:text-ivory-200 transition-colors block"
                >
                  {locale === 'uk' ? hotelConfig.addressUk : hotelConfig.addressEn}
                </a>
              </li>
              <li className="text-sm text-charcoal-500 font-sans">
                {locale === 'uk' ? `Заїзд: ${hotelConfig.checkInTime}` : `Check-in: ${hotelConfig.checkInTime}`}
                <br />
                {locale === 'uk' ? `Виїзд: ${hotelConfig.checkOutTime}` : `Check-out: ${hotelConfig.checkOutTime}`}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gold-500/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-charcoal-600">
            © {year} {hotelName}. {t('footer.rights')}.
          </p>
          <div className="flex gap-6">
            <Link href="/contact" className="font-sans text-xs text-charcoal-600 hover:text-charcoal-400 transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link href="/contact" className="font-sans text-xs text-charcoal-600 hover:text-charcoal-400 transition-colors">
              {t('footer.terms')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
