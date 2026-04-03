'use client'

import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { RoomImage } from '@/components/ui/RoomImage'
import type { Room } from '@/types'

interface RoomGalleryProps {
  room: Room
  locale: string
}

export function RoomGallery({ room, locale }: RoomGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState(-1)
  const photos = room.photos.length > 0 ? room.photos : [{ src: room.coverPhoto, alt: '' }]
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="space-y-3">
      {/* Main photo */}
      <button
        className="relative w-full overflow-hidden group cursor-zoom-in"
        style={{ aspectRatio: '16/9' }}
        onClick={() => setLightboxIndex(activeIndex)}
      >
        <RoomImage
          src={photos[activeIndex].src}
          alt={photos[activeIndex].alt || (locale === 'uk' ? room.nameUk : room.nameEn)}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="transition-transform duration-700 ease-luxury group-hover:scale-[1.02]"
        />
        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-navy-950/70 backdrop-blur-sm px-3 py-1.5">
          <svg className="h-3.5 w-3.5 text-ivory-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="font-sans text-[10px] tracking-widest uppercase text-ivory-300">
            {activeIndex + 1}/{photos.length}
          </span>
        </div>
      </button>

      {/* Thumbnails */}
      {photos.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {photos.slice(0, 5).map((photo, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`relative overflow-hidden transition-all duration-300 ${
                i === activeIndex
                  ? 'ring-2 ring-gold-500 ring-offset-1'
                  : 'opacity-60 hover:opacity-100'
              }`}
              style={{ aspectRatio: '4/3' }}
            >
              <RoomImage
                src={photo.src}
                alt={photo.alt || `Photo ${i + 1}`}
                fill
                sizes="20vw"
                className="object-cover"
              />
              {photos.length > 5 && i === 4 && (
                <div className="absolute inset-0 bg-navy-950/60 flex items-center justify-center">
                  <span className="font-serif text-lg text-ivory-100">
                    +{photos.length - 4}
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={photos.map((p) => ({ src: p.src }))}
      />
    </div>
  )
}
