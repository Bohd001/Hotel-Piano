import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { RoomsSection } from '@/components/sections/RoomsSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { AmenitiesSection } from '@/components/sections/AmenitiesSection'
import { ContactSection } from '@/components/sections/ContactSection'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return {
    title: t('home_title'),
    description: t('home_description'),
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <>
      <HeroSection locale={locale} />
      <AboutSection locale={locale} />
      <RoomsSection locale={locale} />
      <GallerySection locale={locale} />
      <AmenitiesSection locale={locale} />
      <ContactSection locale={locale} />
    </>
  )
}
