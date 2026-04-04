import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { ContactSection } from '@/components/sections/ContactSection'
import { EasyMSWidget } from '@/components/booking/EasyMSWidget'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return { title: t('contact_title') }
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <div className="pt-24">
      {/* Banner */}
      <div className="bg-navy-950 py-20">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-gold-400 mb-3">
            {locale === 'uk' ? 'Звʼязок' : 'Get in Touch'}
          </p>
          <h1 className="font-serif text-display-md lg:text-display-lg text-ivory-100">
            {locale === 'uk' ? 'Контакти' : 'Contact Us'}
          </h1>
        </div>
      </div>

      <ContactSection locale={locale} />

      {/* Booking section */}
      <section className="py-24 bg-ivory-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-gold-600 mb-2">
              {locale === 'uk' ? 'Бронювання' : 'Reservation'}
            </p>
            <h2 className="font-serif text-display-sm text-navy-900">
              {locale === 'uk' ? 'Забронювати номер' : 'Book a Room'}
            </h2>
          </div>
          <EasyMSWidget />
        </div>
      </section>
    </div>
  )
}
