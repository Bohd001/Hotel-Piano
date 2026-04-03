# Luxury Hotel Website

Полноценный luxury hotel booking website на Next.js 14 с поддержкой двух языков (RU/EN) и интеграцией с EasyMS API.

## Стек

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (luxury дизайн-система)
- **Framer Motion** (анимации)
- **next-intl** (i18n: RU/EN)
- **React Hook Form + Zod** (формы и валидация)
- **react-datepicker** (выбор дат)
- **yet-another-react-lightbox** (лайтбокс галереи)

## Быстрый старт

```bash
# 1. Установить зависимости
npm install

# 2. Создать .env.local
cp .env.example .env.local
# Заполнить переменные окружения

# 3. Запустить dev-сервер
npm run dev

# 4. Открыть http://localhost:3000
```

## Переменные окружения (.env.local)

```env
EASYMS_API_URL=https://api.easyms.com/v1
EASYMS_API_KEY=your_key_here
EASYMS_HOTEL_ID=your_hotel_id
EASYMS_PROPERTY_ID=your_property_id
NEXT_PUBLIC_SITE_URL=https://your-hotel.com
NEXT_PUBLIC_HOTEL_NAME=Ваш Отель
NEXT_PUBLIC_HOTEL_PHONE=+7 (XXX) XXX-XX-XX
NEXT_PUBLIC_HOTEL_EMAIL=info@your-hotel.com
NEXT_PUBLIC_HOTEL_ADDRESS=Ваш адрес
```

## Структура проекта

```
src/
├── app/
│   ├── [locale]/           ← Страницы (RU/EN роутинг)
│   │   ├── page.tsx        ← Главная
│   │   ├── rooms/          ← Каталог номеров
│   │   │   └── [slug]/     ← Страница номера
│   │   ├── gallery/        ← Галерея
│   │   ├── about/          ← Об отеле
│   │   └── contact/        ← Контакты + форма брони
│   └── api/
│       └── booking/
│           ├── check-availability/  ← Проверка доступности
│           └── create/              ← Создание брони
├── components/
│   ├── layout/             ← Header, Footer, LanguageSwitcher
│   ├── sections/           ← Hero, Rooms, Gallery, About, etc.
│   ├── rooms/              ← RoomCard, RoomGallery
│   ├── booking/            ← BookingForm
│   └── ui/                 ← Button, RoomImage, SectionHeading
├── data/
│   ├── rooms.ts            ← Данные 6 номеров (4 стандарт, 1 полулюкс, 1 люкс)
│   └── hotel.ts            ← Конфиг отеля, удобства, пути к фото
├── lib/
│   ├── easyms/             ← Интеграция с EasyMS API
│   │   ├── client.ts       ← HTTP клиент
│   │   ├── adapter.ts      ← Бизнес-логика (проверка, создание брони)
│   │   └── types.ts        ← TypeScript типы для API
│   └── utils/              ← Форматирование, даты, утилиты
├── i18n/                   ← next-intl конфигурация
└── types/                  ← Общие TypeScript типы
messages/
├── ru.json                 ← Все тексты на русском
└── en.json                 ← Все тексты на английском
public/
└── images/                 ← ВАШ КОНТЕНТ ЗДЕСЬ
    ├── hotel/              ← Общие фото отеля
    └── rooms/              ← Фото по номерам
        ├── standard-1/
        ├── standard-2/
        ├── standard-3/
        ├── standard-4/
        ├── semi-suite/
        └── suite/
```

## Добавление фотографий

Подробная инструкция: **[PHOTO_GUIDE.md](PHOTO_GUIDE.md)**

Кратко:
1. Положи фото в `public/images/rooms/[slug]/cover.jpg`
2. Обнови пути в `src/data/rooms.ts`

## Подключение EasyMS API

Все изменения нужно делать в `src/lib/easyms/`:

### 1. Заполнить .env.local
```env
EASYMS_API_URL=https://реальный-url-easyms.com/api
EASYMS_API_KEY=твой-api-ключ
EASYMS_HOTEL_ID=твой-hotel-id
```

### 2. adapter.ts — поменять endpoint'ы
```typescript
// Проверка доступности
await easymsClient.post('/РЕАЛЬНЫЙ_ENDPOINT', payload)

// Создание брони
await easymsClient.post('/РЕАЛЬНЫЙ_ENDPOINT', payload)
```

### 3. Обновить структуры данных
В `src/lib/easyms/types.ts` замени placeholder поля на реальные из документации EasyMS.

### 4. Обновить easymsRoomId в rooms.ts
```typescript
// src/data/rooms.ts — для каждого номера:
easymsRoomId: 'РЕАЛЬНЫЙ_ID_ИЗ_EASYMS',
```

## Что нужно заменить (чеклист)

- [ ] `src/data/hotel.ts` — название, телефон, адрес, email, соцсети
- [ ] `src/data/rooms.ts` — `easymsRoomId` для каждого из 6 номеров
- [ ] `.env.local` — все переменные EasyMS
- [ ] `src/lib/easyms/adapter.ts` — реальные endpoint'ы EasyMS
- [ ] `src/lib/easyms/types.ts` — структуры запросов/ответов EasyMS
- [ ] `public/images/hotel/` — фото отеля
- [ ] `public/images/rooms/*/` — фото каждого номера
- [ ] `messages/ru.json` и `en.json` — описания, тексты, адрес

## Добавление 3-го языка

1. Создать `messages/[locale].json`
2. Добавить locale в `src/i18n/routing.ts`:
   ```typescript
   locales: ['ru', 'en', 'de'], // например
   ```
3. Обновить LanguageSwitcher в `src/components/layout/LanguageSwitcher.tsx`

## Деплой

```bash
# Production build
npm run build
npm start

# Или Vercel (рекомендуется)
vercel deploy
```

Не забудь добавить переменные окружения в настройках Vercel/хостинга.
