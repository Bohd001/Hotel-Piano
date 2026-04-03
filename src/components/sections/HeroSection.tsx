'use client'

import { useTranslations } from 'next-intl'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/Button'
import { hotelConfig } from '@/data/hotel'

export function HeroSection({ locale }: { locale: string }) {
  const t = useTranslations()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const hotelName = locale === 'uk' ? hotelConfig.nameUk : hotelConfig.nameEn

  return (
    <section ref={ref} className="relative h-screen min-h-[600px] max-h-[1000px] overflow-hidden bg-navy-950">
      {/* Background photo with parallax */}
      <motion.div style={{ y }} className="absolute inset-0 will-change-transform">
        <Image
          src={hotelConfig.heroPhoto}
          alt={hotelName}
          fill
          priority
          className="object-cover"
          sizes="100vw"
          onError={(e) => {
            // Fallback gradient if no hero photo uploaded yet
            ;(e.target as HTMLImageElement).style.display = 'none'
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-overlay-strong" />
        <div className="absolute inset-0 bg-gradient-hero" />
      </motion.div>

      {/* Dark fallback if no image */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-charcoal-900 -z-10" />

      {/* Decorative corner lines */}
      <div className="absolute top-32 left-8 right-8 bottom-8 border border-gold-500/10 pointer-events-none hidden lg:block" />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col justify-end pb-20 lg:pb-28"
      >
        <div className="mx-auto w-full max-w-8xl px-4 sm:px-6 lg:px-8">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-[11px] tracking-[0.4em] uppercase text-gold-400 mb-4"
          >
            {hotelName}
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-display-lg lg:text-display-xl xl:text-display-2xl text-ivory-100 leading-tight max-w-3xl"
          >
            {t('hero.tagline')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-4 font-sans text-base lg:text-lg text-ivory-300/80 max-w-xl"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link href="/rooms">
              <Button variant="gold" size="lg">
                {t('hero.cta_book')}
              </Button>
            </Link>
            <Link href="/rooms">
              <Button variant="ghost" size="lg" className="border border-ivory-100/30 hover:border-ivory-100/60">
                {t('hero.cta_rooms')}
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-ivory-400/60">
          {t('hero.scroll')}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-px bg-gradient-to-b from-ivory-400/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
