import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { rooms } from '@/data/rooms'
import { RoomCard } from '@/components/rooms/RoomCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return {
    title: t('rooms_title'),
    description: t('rooms_description'),
  }
}

export default async function RoomsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'rooms' })

  return (
    <div className="pt-24 pb-24 min-h-screen bg-ivory-100">
      {/* Hero banner */}
      <div className="relative bg-navy-950 py-20 mb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-gold-500 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-gold-400 mb-3">
            {locale === 'uk' ? 'Розміщення' : 'Accommodation'}
          </p>
          <h1 className="font-serif text-display-md lg:text-display-lg text-ivory-100">
            {t('title')}
          </h1>
          <p className="mt-4 font-sans text-base text-ivory-300/70 max-w-xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        {/* Standard rooms */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px flex-1 bg-ivory-300" />
            <span className="font-sans text-[11px] tracking-[0.3em] uppercase text-charcoal-400">
              {t('standard')}
            </span>
            <span className="h-px flex-1 bg-ivory-300" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {rooms
              .filter((r) => r.category === 'standard')
              .map((room) => (
                <RoomCard key={room.id} room={room} locale={locale} />
              ))}
          </div>
        </div>

        {/* Semi-suite */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px flex-1 bg-ivory-300" />
            <span className="font-sans text-[11px] tracking-[0.3em] uppercase text-charcoal-400">
              {t('semi_suite')}
            </span>
            <span className="h-px flex-1 bg-ivory-300" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {rooms
              .filter((r) => r.category === 'semi-suite')
              .map((room) => (
                <RoomCard key={room.id} room={room} locale={locale} />
              ))}
          </div>
        </div>

        {/* Suite */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px flex-1 bg-ivory-300" />
            <span className="font-sans text-[11px] tracking-[0.3em] uppercase text-gold-600">
              {t('suite')}
            </span>
            <span className="h-px flex-1 bg-ivory-300" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {rooms
              .filter((r) => r.category === 'suite')
              .map((room) => (
                <RoomCard key={room.id} room={room} locale={locale} />
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
