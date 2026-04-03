'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RoomImage } from '@/components/ui/RoomImage'
import { hotelConfig } from '@/data/hotel'

export function GallerySection({ locale }: { locale: string }) {
  const t = useTranslations()
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const photos = hotelConfig.galleryPhotos.slice(0, 8)

  return (
    <section className="py-24 lg:py-32 bg-navy-950">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={locale === 'uk' ? 'Атмосфера' : 'Atmosphere'}
          title={t('gallery.title')}
          subtitle={t('gallery.subtitle')}
          light
        />

        {/* Masonry-style grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {photos.map((photo, i) => {
            // Create visual interest with varying aspect ratios
            const isWide = i === 0 || i === 5
            const isTall = i === 2 || i === 7
            return (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className={`relative overflow-hidden group cursor-pointer bg-navy-900 ${
                  isWide ? 'col-span-2' : ''
                } ${isTall ? 'row-span-2' : ''}`}
                style={{ aspectRatio: isTall ? '3/4' : isWide ? '16/9' : '4/3' }}
                onClick={() => setLightboxIndex(i)}
                aria-label={t('gallery.open')}
              >
                <RoomImage
                  src={photo}
                  alt={`Gallery photo ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  className="transition-transform duration-700 ease-luxury group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/30 transition-all duration-400" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <div className="h-10 w-10 rounded-full border border-ivory-100/60 flex items-center justify-center backdrop-blur-sm">
                    <svg className="h-4 w-4 text-ivory-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={photos.map((src) => ({ src }))}
      />
    </section>
  )
}
