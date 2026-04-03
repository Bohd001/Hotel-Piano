'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { RoomImage } from '@/components/ui/RoomImage'
import { formatPrice } from '@/lib/utils'
import type { Room } from '@/types'
import { Users, Maximize2 } from 'lucide-react'

interface RoomCardProps {
  room: Room
  locale: string
}

export function RoomCard({ room, locale }: RoomCardProps) {
  const t = useTranslations('rooms')

  const name = locale === 'uk' ? room.nameUk : room.nameEn
  const shortDesc = locale === 'uk' ? room.shortDescriptionUk : room.shortDescriptionEn

  const categoryLabel = {
    standard: t('standard'),
    'semi-suite': t('semi_suite'),
    suite: t('suite'),
  }[room.category]

  return (
    <div className="group relative bg-ivory-50 overflow-hidden flex flex-col h-full border border-ivory-300 hover:border-gold-400 transition-all duration-400">
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <RoomImage
          src={room.coverPhoto}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="transition-transform duration-700 ease-luxury group-hover:scale-105"
        />
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="font-sans text-[9px] tracking-[0.25em] uppercase bg-navy-900/80 backdrop-blur-sm text-gold-400 px-3 py-1.5">
            {categoryLabel}
          </span>
        </div>
        {/* Dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-serif text-xl text-navy-900 leading-snug">
            {name}
          </h3>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-3">
          <span className="flex items-center gap-1.5 text-charcoal-500">
            <Users className="h-3.5 w-3.5 text-gold-500" />
            <span className="font-sans text-xs">{room.capacity} {t('guests')}</span>
          </span>
          <span className="flex items-center gap-1.5 text-charcoal-500">
            <Maximize2 className="h-3.5 w-3.5 text-gold-500" />
            <span className="font-sans text-xs">{room.size} {t('sqm')}</span>
          </span>
        </div>

        {/* Description */}
        <p className="font-sans text-sm text-charcoal-600 leading-relaxed line-clamp-2 flex-1 mb-6">
          {shortDesc}
        </p>

        {/* Divider */}
        <div className="h-px bg-ivory-300 mb-4" />

        {/* Footer: price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal-400">
              {t('from_price')}
            </span>
            <p className="font-serif text-xl text-navy-900 mt-0.5">
              {formatPrice(room.pricePerNight, room.currency, locale)}
            </p>
            <span className="font-sans text-[10px] text-charcoal-400">{t('per_night')}</span>
          </div>

          <Link
            href={`/rooms/${room.slug}`}
            className="inline-flex items-center gap-2 font-sans text-[10px] tracking-[0.2em] uppercase text-navy-900 hover:text-gold-600 transition-colors group/link"
          >
            {t('view_details')}
            <span className="h-px w-5 bg-current transition-all duration-300 group-hover/link:w-8" />
          </Link>
        </div>
      </div>
    </div>
  )
}
