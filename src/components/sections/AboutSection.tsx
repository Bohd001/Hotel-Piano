'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { RoomImage } from '@/components/ui/RoomImage'
import { hotelConfig } from '@/data/hotel'

export function AboutSection({ locale }: { locale: string }) {
  const t = useTranslations()

  const stats = [
    { valueUk: '6', valueEn: '6', labelUk: 'Номерів', labelEn: 'Rooms' },
    { valueUk: '24/7', valueEn: '24/7', labelUk: 'Сервіс', labelEn: 'Service' },
    { valueUk: '100%', valueEn: '100%', labelUk: 'Відгуків', labelEn: 'Reviews' },
  ]

  const features = [
    {
      titleUk: 'Преміальний інтер\u2019єр',
      titleEn: 'Premium Interior',
      descUk: 'Кожен номер оформлений з увагою до деталей',
      descEn: 'Each room designed with attention to detail',
    },
    {
      titleUk: 'Персональний сервіс',
      titleEn: 'Personal Service',
      descUk: 'Індивідуальний підхід до кожного гостя',
      descEn: 'Individual approach to every guest',
    },
  ]

  return (
    <section className="py-24 lg:py-32 bg-ivory-100 overflow-hidden">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <RoomImage
                src={hotelConfig.aboutPhoto}
                alt={locale === 'uk' ? hotelConfig.nameUk : hotelConfig.nameEn}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 border border-gold-400/30 pointer-events-none" />

            <div className="absolute -bottom-6 left-4 right-16 lg:right-auto lg:-right-6 bg-navy-900 p-5 flex gap-6">
              {stats.map((stat) => (
                <div key={stat.labelUk} className="text-center">
                  <p className="font-serif text-2xl text-gold-400">
                    {locale === 'uk' ? stat.valueUk : stat.valueEn}
                  </p>
                  <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-ivory-400 mt-0.5">
                    {locale === 'uk' ? stat.labelUk : stat.labelEn}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="pt-8 lg:pt-0"
          >
            <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-gold-600">
              {locale === 'uk' ? 'Про готель' : 'About'}
            </p>
            <h2 className="mt-3 font-serif text-display-md lg:text-display-lg text-navy-900 leading-tight">
              {t('about.story_title')}
            </h2>

            <div className="mt-1 h-px w-12 bg-gold-500" />

            <p className="mt-6 font-sans text-base text-charcoal-600 leading-relaxed">
              {t('about.story_text')}
            </p>
            <p className="mt-4 font-sans text-base text-charcoal-600 leading-relaxed">
              {locale === 'uk'
                ? 'Наш готель \u2014 це не просто місце для сну. Це простір, де кожен гість відчуває себе особливим. Ми уважні до деталей, які створюють неповторну атмосферу затишку та елегантності.'
                : 'Our hotel is more than just a place to sleep. It is a space where every guest feels special. We are attentive to the details that create a unique atmosphere of warmth and elegance.'}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6">
              {features.map((item) => (
                <div key={item.titleEn} className="border-l-2 border-gold-400 pl-4">
                  <p className="font-serif text-base text-navy-900">
                    {locale === 'uk' ? item.titleUk : item.titleEn}
                  </p>
                  <p className="mt-1 font-sans text-sm text-charcoal-500">
                    {locale === 'uk' ? item.descUk : item.descEn}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
