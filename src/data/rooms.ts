import type { Room } from '@/types'

// ============================================
// ROOM DATA — 6 rooms (4 standard, 1 semi-suite, 1 suite)
//
// HOW TO ADD YOUR PHOTOS:
// 1. Put room photos in: public/images/rooms/[room-slug]/
// 2. Update `photos` array and `coverPhoto` for each room
// 3. Update `easymsRoomId` with the real ID from EasyMS
// ============================================

export const rooms: Room[] = [
  // ─── STANDARD 1 ──────────────────────────────────────────────
  {
    id: 'standard-1',
    slug: 'standard-1',
    category: 'standard',
    nameUk: 'Стандартний номер №1',
    nameEn: 'Standard Room №1',
    shortDescriptionUk: 'Затишний номер із продуманим інтер\'єром та всім необхідним для комфортного відпочинку.',
    shortDescriptionEn: 'A cozy room with thoughtful interiors and everything you need for a comfortable stay.',
    descriptionUk:
      'Стандартний номер вирізняється ретельно продуманим дизайном і затишною атмосферою. Тут є все необхідне для повноцінного відпочинку: зручне ліжко з якісною постільною білизною, ванна кімната з душем, робочий стіл і всі сучасні зручності. Просторе планування створює відчуття домашнього комфорту вдалині від дому.',
    descriptionEn:
      'The Standard Room features a carefully crafted design and cozy atmosphere. Everything you need for a full rest: a comfortable bed with quality linen, private bathroom with shower, work desk, and all modern amenities.',
    capacity: 2,
    size: 22,
    pricePerNight: 1800,
    currency: 'UAH',
    features: { bed: 'Двоспальне ліжко', view: 'Вид на двір' },
    amenities: [
      { icon: 'wifi', nameUk: 'Безкоштовний Wi-Fi', nameEn: 'Free Wi-Fi' },
      { icon: 'tv', nameUk: 'Телевізор', nameEn: 'Smart TV' },
      { icon: 'shower', nameUk: 'Душ', nameEn: 'Shower' },
      { icon: 'air-vent', nameUk: 'Кондиціонер', nameEn: 'Air Conditioning' },
      { icon: 'coffee', nameUk: 'Чай/кава', nameEn: 'Tea/Coffee Maker' },
      { icon: 'sparkles', nameUk: 'Косметичний набір (шампунь, мило, гель для душу)', nameEn: 'Toiletry Set (shampoo, soap, shower gel)' },
    ],
    coverPhoto: '/images/rooms/standard-1/cover.jpg',
    photos: [
      { src: '/images/rooms/standard-1/cover.jpg', alt: 'Standard Room 1' },
      { src: '/images/rooms/standard-1/photo-2.jpg', alt: 'Bathroom' },
      { src: '/images/rooms/standard-1/photo-3.jpg', alt: 'Details' },
    ],
    easymsRoomId: 'REPLACE_WITH_EASYMS_ROOM_ID_1',
  },

  // ─── STANDARD 2 ──────────────────────────────────────────────
  {
    id: 'standard-2',
    slug: 'standard-2',
    category: 'standard',
    nameUk: 'Стандартний номер №2',
    nameEn: 'Standard Room №2',
    shortDescriptionUk: 'Світлий номер із сучасним інтер\'єром і високим рівнем комфорту.',
    shortDescriptionEn: 'A bright room with contemporary interiors and a high level of comfort.',
    descriptionUk:
      'Світлий і сучасний стандартний номер, оформлений у теплій колірній гамі. Зручне двоспальне ліжко, гарне освітлення, просторна ванна кімната і всі необхідні зручності для відпочинку або ділової поїздки.',
    descriptionEn:
      'A bright and modern standard room finished in warm tones. Comfortable double bed, excellent lighting, spacious bathroom, and all the amenities needed for leisure or a business trip.',
    capacity: 2,
    size: 22,
    pricePerNight: 1800,
    currency: 'UAH',
    features: { bed: 'Двоспальне ліжко', view: 'Вид на вулицю' },
    amenities: [
      { icon: 'wifi', nameUk: 'Безкоштовний Wi-Fi', nameEn: 'Free Wi-Fi' },
      { icon: 'tv', nameUk: 'Телевізор', nameEn: 'Smart TV' },
      { icon: 'shower', nameUk: 'Душ', nameEn: 'Shower' },
      { icon: 'air-vent', nameUk: 'Кондиціонер', nameEn: 'Air Conditioning' },
      { icon: 'coffee', nameUk: 'Чай/кава', nameEn: 'Tea/Coffee Maker' },
      { icon: 'sparkles', nameUk: 'Косметичний набір (шампунь, мило, гель для душу)', nameEn: 'Toiletry Set (shampoo, soap, shower gel)' },
    ],
    coverPhoto: '/images/rooms/standard-2/cover.jpg',
    photos: [
      { src: '/images/rooms/standard-2/cover.jpg', alt: 'Standard Room 2' },
      { src: '/images/rooms/standard-2/photo-2.jpg', alt: 'Bathroom' },
      { src: '/images/rooms/standard-2/photo-3.jpg', alt: 'Details' },
    ],
    easymsRoomId: 'REPLACE_WITH_EASYMS_ROOM_ID_2',
  },

  // ─── STANDARD 3 ──────────────────────────────────────────────
  {
    id: 'standard-3',
    slug: 'standard-3',
    category: 'standard',
    nameUk: 'Стандартний номер №3',
    nameEn: 'Standard Room №3',
    shortDescriptionUk: 'Класичний стандарт із акцентом на затишок і приватність.',
    shortDescriptionEn: 'A classic standard with a focus on coziness and privacy.',
    descriptionUk:
      'Класичний стандартний номер у спокійній нейтральній колірній гамі. Відрізняється гарною звукоізоляцією та приємною атмосферою. Ідеально підходить для відпочинку після насиченого дня.',
    descriptionEn:
      'A classic standard room in calm, neutral tones. Features excellent soundproofing and a pleasant atmosphere. Ideal for relaxing after a busy day.',
    capacity: 2,
    size: 20,
    pricePerNight: 1800,
    currency: 'UAH',
    features: { bed: 'Двоспальне ліжко' },
    amenities: [
      { icon: 'wifi', nameUk: 'Безкоштовний Wi-Fi', nameEn: 'Free Wi-Fi' },
      { icon: 'tv', nameUk: 'Телевізор', nameEn: 'Smart TV' },
      { icon: 'shower', nameUk: 'Душ', nameEn: 'Shower' },
      { icon: 'air-vent', nameUk: 'Кондиціонер', nameEn: 'Air Conditioning' },
      { icon: 'coffee', nameUk: 'Чай/кава', nameEn: 'Tea/Coffee Maker' },
      { icon: 'sparkles', nameUk: 'Косметичний набір (шампунь, мило, гель для душу)', nameEn: 'Toiletry Set (shampoo, soap, shower gel)' },
    ],
    coverPhoto: '/images/rooms/standard-3/cover.jpg',
    photos: [
      { src: '/images/rooms/standard-3/cover.jpg', alt: 'Standard Room 3' },
      { src: '/images/rooms/standard-3/photo-2.jpg', alt: 'Bathroom' },
      { src: '/images/rooms/standard-3/photo-3.jpg', alt: 'Details' },
    ],
    easymsRoomId: 'REPLACE_WITH_EASYMS_ROOM_ID_3',
  },

  // ─── STANDARD 4 ──────────────────────────────────────────────
  {
    id: 'standard-4',
    slug: 'standard-4',
    category: 'standard',
    nameUk: 'Стандартний номер №6',
    nameEn: 'Standard Room №6',
    shortDescriptionUk: 'Просторий стандарт із двома окремими ліжками.',
    shortDescriptionEn: 'A spacious standard room with two separate single beds.',
    descriptionUk:
      'Просторий стандартний номер із двома окремими ліжками — ідеальний варіант для двох мандрівників або колег. Оснащений усім необхідним для комфортного проживання.',
    descriptionEn:
      'A spacious standard room with two separate beds — an ideal option for two travelers or colleagues. Equipped with everything necessary for a comfortable stay.',
    capacity: 2,
    size: 24,
    pricePerNight: 1800,
    currency: 'UAH',
    features: { bed: 'Два окремі ліжка' },
    amenities: [
      { icon: 'wifi', nameUk: 'Безкоштовний Wi-Fi', nameEn: 'Free Wi-Fi' },
      { icon: 'tv', nameUk: 'Телевізор', nameEn: 'Smart TV' },
      { icon: 'shower', nameUk: 'Душ', nameEn: 'Shower' },
      { icon: 'air-vent', nameUk: 'Кондиціонер', nameEn: 'Air Conditioning' },
      { icon: 'coffee', nameUk: 'Чай/кава', nameEn: 'Tea/Coffee Maker' },
      { icon: 'sparkles', nameUk: 'Косметичний набір (шампунь, мило, гель для душу)', nameEn: 'Toiletry Set (shampoo, soap, shower gel)' },
    ],
    coverPhoto: '/images/rooms/standard-4/cover.jpg',
    photos: [
      { src: '/images/rooms/standard-4/cover.jpg', alt: 'Standard Room 4' },
      { src: '/images/rooms/standard-4/photo-2.jpg', alt: 'Bathroom' },
      { src: '/images/rooms/standard-4/photo-3.jpg', alt: 'Details' },
    ],
    easymsRoomId: 'REPLACE_WITH_EASYMS_ROOM_ID_4',
  },

  // ─── SEMI-SUITE (НАПІВЛЮКС) ───────────────────────────────────
  {
    id: 'semi-suite',
    slug: 'semi-suite',
    category: 'semi-suite',
    nameUk: 'Напівлюкс',
    nameEn: 'Junior Suite',
    shortDescriptionUk: 'Просторий напівлюкс із окремою вітальною зоною та вишуканим інтер\'єром.',
    shortDescriptionEn: 'A spacious junior suite with a separate living area and refined interiors.',
    descriptionUk:
      'Напівлюкс пропонує значно більше простору та покращений рівень комфорту. Окрема вітальна зона з розкладним диваном, двоспальне ліжко та душова кабіна. Продуманий інтер\'єр і висока якість текстилю створюють атмосферу домашнього затишку з готельним сервісом.',
    descriptionEn:
      'The Junior Suite offers significantly more space and an elevated level of comfort. A separate living area with a sofa bed, a double bed, and a shower cabin. Thoughtful interiors and quality textiles create a homely atmosphere with hotel service.',
    capacity: 3,
    size: 38,
    pricePerNight: 2000,
    currency: 'UAH',
    features: { bed: 'Двоспальне ліжко', view: 'Вид на місто', floor: 'Верхні поверхи' },
    amenities: [
      { icon: 'wifi', nameUk: 'Безкоштовний Wi-Fi', nameEn: 'Free Wi-Fi' },
      { icon: 'tv', nameUk: 'Телевізор', nameEn: 'Smart TV' },
      { icon: 'shower', nameUk: 'Душова кабіна', nameEn: 'Shower Cabin' },
      { icon: 'air-vent', nameUk: 'Кондиціонер', nameEn: 'Air Conditioning' },
      { icon: 'refrigerator', nameUk: 'Міні-холодильник', nameEn: 'Mini Fridge' },
      { icon: 'sofa', nameUk: 'Розкладний диван', nameEn: 'Sofa Bed' },
      { icon: 'bed-double', nameUk: 'Двоспальне ліжко', nameEn: 'Double Bed' },
      { icon: 'sparkles', nameUk: 'Косметичний набір (шампунь, мило, гель для душу)', nameEn: 'Toiletry Set (shampoo, soap, shower gel)' },
    ],
    coverPhoto: '/images/rooms/semi-suite/cover.jpg',
    photos: [
      { src: '/images/rooms/semi-suite/cover.jpg', alt: 'Junior Suite' },
      { src: '/images/rooms/semi-suite/living.jpg', alt: 'Living Area' },
      { src: '/images/rooms/semi-suite/bathroom.jpg', alt: 'Bathroom' },
      { src: '/images/rooms/semi-suite/bedroom.jpg', alt: 'Bedroom' },
      { src: '/images/rooms/semi-suite/view.jpg', alt: 'View' },
    ],
    easymsRoomId: 'REPLACE_WITH_EASYMS_ROOM_ID_5',
  },

  // ─── SUITE (ЛЮКС) ─────────────────────────────────────────────
  {
    id: 'suite',
    slug: 'suite',
    category: 'suite',
    nameUk: 'Люкс',
    nameEn: 'Suite',
    shortDescriptionUk: 'Вершина розкоші. Просторий люкс із панорамними видами та ексклюзивним сервісом.',
    shortDescriptionEn: 'The pinnacle of luxury. A spacious suite with panoramic views and exclusive service.',
    descriptionUk:
      'Наш флагманський номер Люкс — це втілення розкоші та бездоганного комфорту. Просторий спальний простір із ліжком King-size, окрема вітальна з обіднею зоною, ванна кімната преміум-класу з окремою ванною та душем. Панорамні види, консьєрж-сервіс і все для незабутнього перебування.',
    descriptionEn:
      'Our flagship Suite is the embodiment of luxury and impeccable comfort. A spacious bedroom with a King-size bed, a separate living room with dining area, a premium bathroom with a standalone bathtub and shower. Panoramic views, concierge service, and everything for an unforgettable stay.',
    capacity: 3,
    size: 65,
    pricePerNight: 2300,
    currency: 'UAH',
    features: { bed: 'Ліжко King-size', view: 'Панорамний вид', floor: 'Пентхаус' },
    amenities: [
      { icon: 'wifi', nameUk: 'Безкоштовний Wi-Fi', nameEn: 'Free Wi-Fi' },
      { icon: 'tv', nameUk: 'Телевізори у кожній кімнаті', nameEn: 'Smart TVs in Every Room' },
      { icon: 'bath', nameUk: 'Окрема ванна', nameEn: 'Standalone Bathtub' },
      { icon: 'shower', nameUk: 'Тропічний душ', nameEn: 'Rain Shower' },
      { icon: 'air-vent', nameUk: 'Клімат-контроль', nameEn: 'Climate Control' },
      { icon: 'refrigerator', nameUk: 'Повний міні-бар', nameEn: 'Full Mini Bar' },
      { icon: 'coffee', nameUk: 'Кавомашина Nespresso', nameEn: 'Nespresso Machine' },
      { icon: 'sofa', nameUk: 'Окрема вітальна', nameEn: 'Separate Living Room' },
      { icon: 'utensils', nameUk: 'Обідня зона', nameEn: 'Dining Area' },
      { icon: 'concierge-bell', nameUk: 'Консьєрж 24/7', nameEn: '24/7 Concierge' },
      { icon: 'sparkles', nameUk: 'Щоденне прибирання', nameEn: 'Daily Housekeeping' },
      { icon: 'shirt', nameUk: 'Халати та капці', nameEn: 'Bathrobes & Slippers' },
      { icon: 'sparkles', nameUk: 'Косметичний набір (шампунь, мило, гель для душу)', nameEn: 'Toiletry Set (shampoo, soap, shower gel)' },
    ],
    coverPhoto: '/images/rooms/suite/cover.jpg',
    photos: [
      { src: '/images/rooms/suite/cover.jpg', alt: 'Suite' },
      { src: '/images/rooms/suite/living.jpg', alt: 'Living Room' },
      { src: '/images/rooms/suite/bedroom.jpg', alt: 'Bedroom' },
      { src: '/images/rooms/suite/bathroom.jpg', alt: 'Bathroom' },
      { src: '/images/rooms/suite/view.jpg', alt: 'Panoramic View' },
      { src: '/images/rooms/suite/dining.jpg', alt: 'Dining Area' },
    ],
    easymsRoomId: 'REPLACE_WITH_EASYMS_ROOM_ID_6',
  },
]

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((r) => r.slug === slug)
}

export function getRoomsByCategory(category: Room['category']): Room[] {
  return rooms.filter((r) => r.category === category)
}
