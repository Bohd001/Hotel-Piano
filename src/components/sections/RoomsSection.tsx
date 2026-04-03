'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { rooms } from '@/data/rooms'
import { RoomCard } from '@/components/rooms/RoomCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Link } from '@/i18n/navigation'

export function RoomsSection({ locale }: { locale: string }) {
  const t = useTranslations()

  // Show 3 rooms on homepage: 1 standard, 1 semi-suite, 1 suite
  const featured = [
    rooms.find(r => r.category === 'standard'),
    rooms.find(r => r.category === 'semi-suite'),
    rooms.find(r => r.category === 'suite'),
  ].filter(Boolean)

  return (
    <section className="py-24 lg:py-32 bg-ivory-100">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={locale === 'uk' ? 'Розміщення' : 'Accommodation'}
          title={t('rooms.title')}
          subtitle={t('rooms.subtitle')}
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((room, i) => room && (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <RoomCard room={room} locale={locale} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <Link
            href="/rooms"
            className="inline-flex items-center gap-3 font-sans text-xs tracking-[0.2em] uppercase text-navy-900 hover:text-gold-600 transition-colors duration-300 group"
          >
            <span className="h-px w-8 bg-gold-500 transition-all duration-300 group-hover:w-12" />
            {t('common.see_all')}
            <span className="h-px w-8 bg-gold-500 transition-all duration-300 group-hover:w-12" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
