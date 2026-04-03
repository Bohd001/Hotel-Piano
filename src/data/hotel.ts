// ============================================
// Hotel metadata and content
// Update with your real information
// ============================================

export const hotelConfig = {
  nameUk: 'Hotel Piano',
  nameEn: 'Hotel Piano',
  taglineUk: 'Музика затишку. Гармонія відпочинку.',
  taglineEn: 'The music of comfort. The harmony of rest.',
  phone: process.env.NEXT_PUBLIC_HOTEL_PHONE || '+380735855455',
  email: process.env.NEXT_PUBLIC_HOTEL_EMAIL || 'hotelpiano.com.ua@gmail.com',
  addressUk: 'просп. Голосіївський, 130/57, Київ, 03127',
  addressEn: 'Golosiivskyi Ave, 130/57, Kyiv, 03127',
  mapsUrl: 'https://maps.app.goo.gl/zMtQ8B6MxjMNQuwm9?g_st=ic',
  checkInTime: '14:00',
  checkOutTime: '12:00',
  social: {
    instagram: '', // ← REPLACE with your Instagram handle
    telegram: '',  // ← REPLACE with your Telegram channel
    vk: '',
  },
  heroPhoto: '/images/hotel/hero.jpg',
  heroPhotoMobile: '/images/hotel/hero-mobile.jpg',
  galleryPhotos: [
    '/images/hotel/gallery-1.jpg',
    '/images/hotel/gallery-2.jpg',
    '/images/hotel/gallery-3.jpg',
    '/images/hotel/gallery-4.jpg',
    '/images/hotel/gallery-5.jpg',
    '/images/hotel/gallery-6.jpg',
    '/images/hotel/gallery-7.jpg',
    '/images/hotel/gallery-8.jpg',
  ],
  aboutPhoto: '/images/hotel/about.jpg',
  amenitiesPhoto: '/images/hotel/amenities.jpg',
}

export const hotelAmenities = [
  {
    icon: 'wifi',
    titleUk: 'Безкоштовний Wi-Fi',
    titleEn: 'Free Wi-Fi',
    descUk: 'Високошвидкісний інтернет у всіх зонах готелю',
    descEn: 'High-speed internet throughout the hotel',
  },
  {
    icon: 'parking',
    titleUk: 'Парковка',
    titleEn: 'Parking',
    descUk: 'Загальна парковка поруч з готелем',
    descEn: 'Public parking near the hotel',
  },
  {
    icon: 'coffee',
    titleUk: 'Сніданок',
    titleEn: 'Breakfast',
    descUk: 'Сніданок за додаткову плату',
    descEn: 'Breakfast available at an additional charge',
  },
  {
    icon: 'sparkles',
    titleUk: 'Прибирання',
    titleEn: 'Housekeeping',
    descUk: 'Щоденне прибирання номерів',
    descEn: 'Daily housekeeping service',
  },
  {
    icon: 'shield-check',
    titleUk: 'Безпека',
    titleEn: 'Security',
    descUk: 'Цілодобова охорона та відеоспостереження',
    descEn: '24/7 security and video surveillance',
  },
]
