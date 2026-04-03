'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { hotelConfig } from '@/data/hotel'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function ContactSection({ locale }: { locale: string }) {
  const t = useTranslations()

  const contacts = [
    {
      icon: Phone,
      labelUk: 'Телефон',
      labelEn: 'Phone',
      value: hotelConfig.phone,
      href: `tel:${hotelConfig.phone}`,
    },
    {
      icon: Mail,
      labelUk: 'Email',
      labelEn: 'Email',
      value: hotelConfig.email,
      href: `mailto:${hotelConfig.email}`,
    },
    {
      icon: MapPin,
      labelUk: 'Адреса',
      labelEn: 'Address',
      value: locale === 'uk' ? hotelConfig.addressUk : hotelConfig.addressEn,
      href: hotelConfig.mapsUrl,
    },
    {
      icon: Clock,
      labelUk: 'Время',
      labelEn: 'Hours',
      value: locale === 'uk'
        ? `Заїзд: ${hotelConfig.checkInTime} / Виїзд: ${hotelConfig.checkOutTime}`
        : `Check-in: ${hotelConfig.checkInTime} / Check-out: ${hotelConfig.checkOutTime}`,
    },
  ]

  return (
    <section className="py-24 lg:py-32 bg-navy-950">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={locale === 'uk' ? 'Звʼязок' : 'Contact'}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
          light
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contacts.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-gold-500/10 bg-navy-900/50 p-6 hover:border-gold-500/30 transition-colors duration-400 group"
              >
                <div className="h-10 w-10 flex items-center justify-center border border-gold-500/20 group-hover:border-gold-500/50 transition-colors mb-4">
                  <Icon className="h-4 w-4 text-gold-400" />
                </div>
                <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-gold-500 mb-2">
                  {locale === 'uk' ? item.labelUk : item.labelEn}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="font-sans text-sm text-ivory-300 hover:text-ivory-100 transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="font-sans text-sm text-ivory-300">{item.value}</p>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
