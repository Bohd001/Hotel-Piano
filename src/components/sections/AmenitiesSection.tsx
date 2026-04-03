'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { hotelAmenities } from '@/data/hotel'
import {
  Wifi, Car, Coffee, ConciergeBell, Sparkles, ShieldCheck,
} from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wifi: Wifi,
  parking: Car,
  coffee: Coffee,
  'concierge-bell': ConciergeBell,
  sparkles: Sparkles,
  'shield-check': ShieldCheck,
}

export function AmenitiesSection({ locale }: { locale: string }) {
  const t = useTranslations()

  return (
    <section className="py-24 lg:py-32 bg-ivory-200">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={locale === 'uk' ? 'Сервіс' : 'Services'}
          title={t('about.amenities_title')}
        />

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {hotelAmenities.map((amenity, i) => {
            const Icon = iconMap[amenity.icon]
            return (
              <motion.div
                key={amenity.icon}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="flex flex-col items-center text-center gap-3 p-6 bg-ivory-50 border border-ivory-300 hover:border-gold-400 transition-all duration-300 group"
              >
                <div className="w-10 h-10 flex items-center justify-center text-gold-600 group-hover:text-gold-500 transition-colors">
                  {Icon ? <Icon className="h-6 w-6" /> : null}
                </div>
                <p className="font-sans text-xs tracking-wide text-navy-900 font-medium">
                  {locale === 'uk' ? amenity.titleUk : amenity.titleEn}
                </p>
                <p className="font-sans text-[11px] text-charcoal-500 leading-relaxed hidden md:block">
                  {locale === 'uk' ? amenity.descUk : amenity.descEn}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
