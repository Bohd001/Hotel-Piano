'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface RoomImageProps {
  src: string
  alt: string
  fill?: boolean
  width?: number
  height?: number
  className?: string
  priority?: boolean
  sizes?: string
}

/**
 * Smart image component with fallback for missing photos.
 * Shows a luxury placeholder when the image isn't available.
 */
export function RoomImage({
  src,
  alt,
  fill,
  width,
  height,
  className,
  priority,
  sizes,
}: RoomImageProps) {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-charcoal-900',
          className
        )}
      >
        <div className="flex flex-col items-center gap-2 text-gold-500/40">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="text-xs tracking-widest uppercase font-sans opacity-60">Photo</span>
        </div>
      </div>
    )
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={cn('object-cover', className)}
        priority={priority}
        sizes={sizes ?? '100vw'}
        onError={() => setError(true)}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 800}
      height={height ?? 600}
      className={cn('object-cover', className)}
      priority={priority}
      sizes={sizes}
      onError={() => setError(true)}
    />
  )
}
