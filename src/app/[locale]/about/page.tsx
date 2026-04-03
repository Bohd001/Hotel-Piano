import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { AboutSection } from '@/components/sections/AboutSection'
import { AmenitiesSection } from '@/components/sections/AmenitiesSection'
import { ContactSection } from '@/components/sections/ContactSection'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return { title: t('about_title') }
}

export default async function AboutPage({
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
            {locale === 'uk' ? 'Історія' : 'History'}
          </p>
          <h1 className="font-serif text-display-md lg:text-display-lg text-ivory-100">
            {locale === 'uk' ? 'Про готель' : 'About the Hotel'}
          </h1>
        </div>
      </div>

      <AboutSection locale={locale} />
      <AmenitiesSection locale={locale} />
      <ContactSection locale={locale} />
    </div>
  )
}
