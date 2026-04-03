'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { RoomImage } from '@/components/ui/RoomImage'
import { hotelConfig } from '@/data/hotel'
import { rooms } from '@/data/rooms'

export default function GalleryPage({ params }: { params: { locale: string } }) {
  const { locale } = params
  const t = useTranslations('gallery')
  const [lightboxIndex, setLightboxIndex] = useState(-1)
  const [activePhotos, setActivePhotos] = useState<string[]>(hotelConfig.galleryPhotos)
  const [activeFilter, setActiveFilter] = useState<'hotel' | string>('hotel')

  const hotelPhotos = hotelConfig.galleryPhotos

  const filters = [
    { id: 'hotel', labelUk: 'Отель', labelEn: 'Hotel' },
    ...rooms.map((r) => ({
      id: r.slug,
      labelUk: r.nameUk,
      labelEn: r.nameEn,
    })),
  ]

  const handleFilter = (id: string) => {
    setActiveFilter(id)
    if (id === 'hotel') {
      setActivePhotos(hotelPhotos)
    } else {
      const room = rooms.find((r) => r.slug === id)
      setActivePhotos(room ? room.photos.map((p) => p.src) : hotelPhotos)
    }
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-navy-950">
      {/* Header */}
      <div className="py-16 text-center">
        <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-gold-400 mb-3">
          {locale === 'uk' ? 'Візуальна історія' : 'Visual Story'}
        </p>
        <h1 className="font-serif text-display-md lg:text-display-lg text-ivory-100">
          {t('title')}
        </h1>
        <p className="mt-3 font-sans text-base text-ivory-300/70 max-w-lg mx-auto">
          {t('subtitle')}
        </p>
      </div>

      {/* Filters */}
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => handleFilter(f.id)}
              className={`font-sans text-[10px] tracking-[0.2em] uppercase px-5 py-2 border transition-all duration-300 ${
                activeFilter === f.id
                  ? 'border-gold-500 text-gold-400 bg-gold-500/10'
                  : 'border-navy-700 text-ivory-400 hover:border-gold-500/50 hover:text-ivory-200'
              }`}
            >
              {locale === 'uk' ? f.labelUk : f.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry grid */}
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {activePhotos.map((photo, i) => (
            <motion.button
              key={`${activeFilter}-${i}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="relative w-full overflow-hidden group cursor-zoom-in break-inside-avoid block bg-navy-900"
              onClick={() => setLightboxIndex(i)}
              aria-label={t('open')}
            >
              <RoomImage
                src={photo}
                alt={`Gallery ${i + 1}`}
                width={600}
                height={i % 3 === 0 ? 800 : 500}
                className="w-full h-auto transition-transform duration-700 ease-luxury group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/20 transition-all duration-300" />
            </motion.button>
          ))}
        </div>

        {activePhotos.length === 0 && (
          <div className="text-center py-20">
            <p className="font-sans text-sm text-ivory-400/50">
              {locale === 'uk' ? 'Фотографії ще не додані' : 'No photos added yet'}
            </p>
          </div>
        )}
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={activePhotos.map((src) => ({ src }))}
      />
    </div>
  )
}
