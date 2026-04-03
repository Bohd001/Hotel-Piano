import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { rooms, getRoomBySlug } from '@/data/rooms'
import { RoomGallery } from '@/components/rooms/RoomGallery'
import { BookingForm } from '@/components/booking/BookingForm'
import { Link } from '@/i18n/navigation'
import { formatPrice } from '@/lib/utils'
import {
  Wifi, Tv, ShowerHead, Thermometer, Refrigerator, Coffee,
  Bath, Sofa, Utensils, ConciergeBell, Sparkles, Shirt,
  Users, Maximize2, BedDouble,
} from 'lucide-react'

const amenityIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wifi: Wifi,
  tv: Tv,
  shower: ShowerHead,
  'air-vent': Thermometer,
  refrigerator: Refrigerator,
  coffee: Coffee,
  bath: Bath,
  sofa: Sofa,
  utensils: Utensils,
  'concierge-bell': ConciergeBell,
  sparkles: Sparkles,
  shirt: Shirt,
}

export async function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const room = getRoomBySlug(slug)
  if (!room) return {}
  return {
    title: locale === 'uk' ? room.nameUk : room.nameEn,
    description: locale === 'uk' ? room.shortDescriptionUk : room.shortDescriptionEn,
  }
}

export default async function RoomPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const room = getRoomBySlug(slug)
  if (!room) notFound()

  const t = await getTranslations({ locale, namespace: 'rooms' })
  const bt = await getTranslations({ locale, namespace: 'booking' })

  const name = locale === 'uk' ? room.nameUk : room.nameEn
  const description = locale === 'uk' ? room.descriptionUk : room.descriptionEn

  return (
    <div className="pt-24 pb-24 min-h-screen bg-ivory-100">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="py-8 flex items-center gap-2 font-sans text-xs text-charcoal-400">
          <Link href="/" className="hover:text-navy-900 transition-colors">
            {locale === 'uk' ? 'Головна' : 'Home'}
          </Link>
          <span>/</span>
          <Link href="/rooms" className="hover:text-navy-900 transition-colors">
            {t('title')}
          </Link>
          <span>/</span>
          <span className="text-navy-900">{name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 xl:gap-16">
          {/* Left column: gallery + details */}
          <div className="lg:col-span-3 space-y-10">
            {/* Room gallery */}
            <RoomGallery room={room} locale={locale} />

            {/* Room header */}
            <div>
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-2">
                {{
                  standard: t('standard'),
                  'semi-suite': t('semi_suite'),
                  suite: t('suite'),
                }[room.category]}
              </p>
              <h1 className="font-serif text-display-md lg:text-display-lg text-navy-900 leading-tight">
                {name}
              </h1>
              <div className="mt-3 h-px w-12 bg-gold-500" />
            </div>

            {/* Quick specs */}
            <div className="grid grid-cols-3 gap-4">
              <div className="border border-ivory-300 p-4 text-center">
                <BedDouble className="h-5 w-5 text-gold-500 mx-auto mb-2" />
                <p className="font-sans text-[10px] tracking-widest uppercase text-charcoal-400 mb-1">
                  {t('bed_type')}
                </p>
                <p className="font-sans text-sm text-navy-900">{room.features.bed}</p>
              </div>
              <div className="border border-ivory-300 p-4 text-center">
                <Users className="h-5 w-5 text-gold-500 mx-auto mb-2" />
                <p className="font-sans text-[10px] tracking-widest uppercase text-charcoal-400 mb-1">
                  {t('capacity')}
                </p>
                <p className="font-sans text-sm text-navy-900">{room.capacity} {t('guests')}</p>
              </div>
              <div className="border border-ivory-300 p-4 text-center">
                <Maximize2 className="h-5 w-5 text-gold-500 mx-auto mb-2" />
                <p className="font-sans text-[10px] tracking-widest uppercase text-charcoal-400 mb-1">
                  {t('size')}
                </p>
                <p className="font-sans text-sm text-navy-900">{room.size} {t('sqm')}</p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="font-serif text-xl text-navy-900 mb-4">{t('description')}</h2>
              <p className="font-sans text-base text-charcoal-600 leading-relaxed">
                {description}
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-serif text-xl text-navy-900 mb-5">{t('amenities')}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {room.amenities.map((amenity) => {
                  const Icon = amenityIconMap[amenity.icon]
                  return (
                    <div
                      key={amenity.nameEn}
                      className="flex items-center gap-3 py-3 px-4 bg-ivory-50 border border-ivory-300"
                    >
                      {Icon ? (
                        <Icon className="h-4 w-4 text-gold-500 shrink-0" />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-gold-500 shrink-0 mt-0.5" />
                      )}
                      <span className="font-sans text-sm text-navy-900">
                        {locale === 'uk' ? amenity.nameUk : amenity.nameEn}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right column: booking form (sticky) */}
          <div className="lg:col-span-2">
            <div className="sticky top-28">
              <div className="bg-white border border-ivory-300 shadow-sm">
                {/* Price header */}
                <div className="bg-navy-950 px-6 py-5">
                  <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-ivory-400">
                    {t('from_price')}
                  </p>
                  <p className="font-serif text-3xl text-ivory-100 mt-1">
                    {formatPrice(room.pricePerNight, room.currency, locale)}
                  </p>
                  <p className="font-sans text-xs text-gold-400 mt-0.5">
                    {t('per_night')}
                  </p>
                </div>

                {/* Form */}
                <div className="p-6">
                  <p className="font-serif text-lg text-navy-900 mb-5">
                    {bt('title')}
                  </p>
                  <BookingForm initialRoom={room} locale={locale} />
                </div>
              </div>

              {/* Back link */}
              <div className="mt-4 text-center">
                <Link
                  href="/rooms"
                  className="font-sans text-[11px] tracking-[0.2em] uppercase text-charcoal-400 hover:text-navy-900 transition-colors"
                >
                  {t('back_to_rooms')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
