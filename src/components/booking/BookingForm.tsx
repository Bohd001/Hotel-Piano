'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import DatePicker, { registerLocale } from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { uk } from 'date-fns/locale/uk'

registerLocale('uk', uk)
import { Button } from '@/components/ui/Button'
import { PhoneInput } from '@/components/ui/PhoneInput'
import { rooms } from '@/data/rooms'
import { cn, formatPrice, calculateNights, toISODate, getTomorrow, getDaysFromNow } from '@/lib/utils'
import type { Room } from '@/types'
import { CheckCircle, AlertCircle, XCircle } from 'lucide-react'

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().min(7),
  email: z.string().email(),
  checkIn: z.date(),
  checkOut: z.date(),
  guests: z.number().int().min(1),
  roomId: z.string().min(1),
  comment: z.string().optional(),
}).refine((d) => d.checkOut > d.checkIn, {
  message: 'dates_invalid',
  path: ['checkOut'],
})

type FormValues = z.infer<typeof schema>

type BookingStatus =
  | 'idle'
  | 'checking'
  | 'unavailable'
  | 'creating'
  | 'success'
  | 'error'

interface BookingFormProps {
  initialRoom?: Room
  locale: string
}

export function BookingForm({ initialRoom, locale }: BookingFormProps) {
  const t = useTranslations('booking')
  const [status, setStatus] = useState<BookingStatus>('idle')
  const [bookingId, setBookingId] = useState<string>('')
  const [userEmail, setUserEmail] = useState<string>('')

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as never,
    defaultValues: {
      roomId: initialRoom?.easymsRoomId ?? '',
      guests: 2,
      checkIn: getTomorrow(),
      checkOut: getDaysFromNow(3),
    },
  })

  const watchedCheckIn = watch('checkIn')
  const watchedCheckOut = watch('checkOut')
  const watchedRoomId = watch('roomId')
  const watchedGuests = watch('guests')

  const selectedRoom = rooms.find((r) => r.easymsRoomId === watchedRoomId)
  const nights = watchedCheckIn && watchedCheckOut ? calculateNights(watchedCheckIn, watchedCheckOut) : 0
  const totalPrice = selectedRoom ? selectedRoom.pricePerNight * nights : 0

  async function onSubmit(data: FormValues) {
    setUserEmail(data.email)

    // Step 1: Check availability
    setStatus('checking')
    try {
      const availRes = await fetch('/api/booking/check-availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomId: data.roomId,
          checkIn: toISODate(data.checkIn),
          checkOut: toISODate(data.checkOut),
          guests: data.guests,
        }),
      })
      const availData = await availRes.json()

      if (!availData.available) {
        setStatus('unavailable')
        return
      }
    } catch {
      setStatus('error')
      return
    }

    // Step 2: Create booking
    setStatus('creating')
    try {
      const bookRes = await fetch('/api/booking/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomId: data.roomId,
          checkIn: toISODate(data.checkIn),
          checkOut: toISODate(data.checkOut),
          guests: data.guests,
          guestName: `${data.firstName} ${data.lastName}`,
          guestPhone: data.phone,
          guestEmail: data.email,
          comment: data.comment,
        }),
      })
      const bookData = await bookRes.json()

      if (bookData.success) {
        setBookingId(bookData.bookingId ?? bookData.confirmationNumber ?? '—')
        setStatus('success')
      } else if (bookData.unavailable) {
        setStatus('unavailable')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  // ─── Success state ───────────────────────────────────────────
  if (status === 'success') {
    return (
      <div className="text-center py-12 px-6">
        <CheckCircle className="h-14 w-14 text-gold-500 mx-auto mb-4" />
        <h3 className="font-serif text-2xl text-navy-900 mb-3">
          {t('status.success_title')}
        </h3>
        <p className="font-sans text-sm text-charcoal-600 leading-relaxed max-w-sm mx-auto">
          {t('status.success_message')
            .replace('{email}', userEmail)
            .replace('{bookingId}', bookingId)}
        </p>
        <a
          href="/"
          className="mt-8 inline-flex items-center gap-2 font-sans text-[10px] tracking-[0.2em] uppercase text-navy-900 hover:text-gold-600 transition-colors"
        >
          {t('status.success_cta')}
        </a>
      </div>
    )
  }

  const inputCls = (hasError?: boolean) =>
    cn(
      'w-full h-11 px-4 bg-ivory-50 border font-sans text-sm text-navy-900 placeholder:text-charcoal-400',
      'focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-colors',
      hasError ? 'border-red-400' : 'border-ivory-300 hover:border-charcoal-400'
    )

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Name row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal-500 mb-1.5">
            {t('first_name')} *
          </label>
          <input
            {...register('firstName')}
            className={inputCls(!!errors.firstName)}
            placeholder={locale === 'uk' ? 'Ім\u2019я' : 'First name'}
          />
        </div>
        <div>
          <label className="block font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal-500 mb-1.5">
            {t('last_name')} *
          </label>
          <input
            {...register('lastName')}
            className={inputCls(!!errors.lastName)}
            placeholder={locale === 'uk' ? 'Прізвище' : 'Last name'}
          />
        </div>
      </div>

      {/* Phone */}
      <div className="relative">
        <label className="block font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal-500 mb-1.5">
          {t('phone')} *
        </label>
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <PhoneInput
              value={field.value}
              onChange={field.onChange}
              hasError={!!errors.phone}
              locale={locale}
            />
          )}
        />
        {errors.phone && (
          <p className="mt-1 text-xs text-red-500 font-sans">{t('errors.phone_required')}</p>
        )}
      </div>

      {/* Email */}
      <div className="relative">
        <label className="block font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal-500 mb-1.5">
          {t('email')} *
        </label>
        <input
          {...register('email')}
          type="email"
          className={inputCls(!!errors.email)}
          placeholder="email@example.com"
        />
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal-500 mb-1.5">
            {t('check_in')} *
          </label>
          <Controller
            name="checkIn"
            control={control}
            render={({ field }) => (
              <DatePicker
                selected={field.value}
                onChange={field.onChange}
                dateFormat="dd.MM.yyyy"
                minDate={getTomorrow()}
                className={inputCls(!!errors.checkIn)}
                placeholderText="дд.мм.рррр"
                locale={locale === 'uk' ? 'uk' : 'en'}
              />
            )}
          />
        </div>
        <div>
          <label className="block font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal-500 mb-1.5">
            {t('check_out')} *
          </label>
          <Controller
            name="checkOut"
            control={control}
            render={({ field }) => (
              <DatePicker
                selected={field.value}
                onChange={field.onChange}
                dateFormat="dd.MM.yyyy"
                minDate={watchedCheckIn ? new Date(watchedCheckIn.getTime() + 86400000) : getDaysFromNow(2)}
                className={inputCls(!!errors.checkOut)}
                placeholderText="дд.мм.рррр"
                locale={locale === 'uk' ? 'uk' : 'en'}
              />
            )}
          />
          {errors.checkOut && (
            <p className="mt-1 text-xs text-red-500 font-sans">{t('errors.dates_invalid')}</p>
          )}
        </div>
      </div>

      {/* Room + Guests */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal-500 mb-1.5">
            {t('room')} *
          </label>
          <select
            {...register('roomId')}
            className={cn(inputCls(!!errors.roomId), 'cursor-pointer')}
          >
            <option value="">{t('select_room')}</option>
            {rooms.map((r) => (
              <option key={r.id} value={r.easymsRoomId}>
                {locale === 'uk' ? r.nameUk : r.nameEn} — {formatPrice(r.pricePerNight, r.currency, locale)}/{locale === 'uk' ? 'ніч' : 'night'}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal-500 mb-1.5">
            {t('guests')} *
          </label>
          <select
            {...register('guests', { valueAsNumber: true })}
            className={cn(inputCls(!!errors.guests), 'cursor-pointer')}
          >
            {[1, 2, 3].map((n) => (
              <option key={n} value={n}>
                {n} {locale === 'uk' ? ((n === 1 ? 'гість' : n < 5 ? 'гостя' : 'гостей')) : (n === 1 ? 'guest' : 'guests')}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comment */}
      <div>
        <label className="block font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal-500 mb-1.5">
          {t('comment')}
        </label>
        <textarea
          {...register('comment')}
          rows={3}
          className={cn(inputCls(), 'h-auto resize-none py-3')}
          placeholder={t('comment_placeholder')}
        />
      </div>

      {/* Booking summary */}
      {selectedRoom && nights > 0 && (
        <div className="bg-navy-900 p-4 space-y-2">
          <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gold-500">
            {t('summary_title')}
          </p>
          <div className="flex justify-between items-center mt-2">
            <span className="font-sans text-xs text-ivory-400">
              {locale === 'uk' ? selectedRoom.nameUk : selectedRoom.nameEn}
            </span>
            <span className="font-sans text-xs text-ivory-300">
              {formatPrice(selectedRoom.pricePerNight, selectedRoom.currency, locale)} × {nights} {locale === 'uk' ? 'н.' : 'n.'}
            </span>
          </div>
          <div className="flex justify-between items-center border-t border-navy-800 pt-2">
            <span className="font-sans text-xs tracking-widest uppercase text-ivory-300">
              {t('total')}
            </span>
            <span className="font-serif text-lg text-gold-400">
              {formatPrice(totalPrice, selectedRoom.currency, locale)}
            </span>
          </div>
        </div>
      )}

      {/* Status messages */}
      {status === 'unavailable' && (
        <div className="flex gap-3 items-start bg-red-50 border border-red-200 p-4">
          <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
          <p className="font-sans text-sm text-red-700">{t('status.unavailable')}</p>
        </div>
      )}
      {status === 'error' && (
        <div className="flex gap-3 items-start bg-red-50 border border-red-200 p-4">
          <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-sans text-sm font-medium text-red-700">{t('status.error_title')}</p>
            <p className="font-sans text-xs text-red-600 mt-1">{t('status.error_message')}</p>
          </div>
        </div>
      )}

      {/* Submit */}
      <Button
        type="submit"
        variant="gold"
        size="lg"
        className="w-full"
        loading={status === 'checking' || status === 'creating'}
      >
        {status === 'checking'
          ? t('checking')
          : status === 'creating'
          ? t('submitting')
          : t('submit')}
      </Button>

      {status === 'error' && (
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="w-full font-sans text-xs text-charcoal-500 hover:text-navy-900 transition-colors underline underline-offset-2"
        >
          {t('status.error_retry')}
        </button>
      )}
    </form>
  )
}
