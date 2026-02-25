# Доктор Хелпер 🏥

Довідник правил обліку медичних послуг ПМГ 2026 для лікарів.

## Швидкий старт

### 1. Відкрити в CodeSandbox
Натисніть кнопку нижче або відкрийте репозиторій на codesandbox.io

### 2. Встановити залежності
```bash
npm install
```

### 3. Налаштувати змінні середовища
Скопіюйте `.env.local.example` в `.env.local` і заповніть:
```
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

### 4. Запустити
```bash
npm run dev
```

## Стек

- **Frontend**: Next.js 14 + React 18 + Tailwind CSS
- **База даних**: Supabase (PostgreSQL)
- **Хостинг**: Vercel
- **Шрифт**: Onest (Google Fonts)

## Структура проєкту

```
doctor-helper/
├── app/                    # Сторінки (Next.js App Router)
│   ├── page.tsx           # Головна
│   ├── layout.tsx         # Кореневий layout
│   ├── specialists/       # Каталог спеціалістів
│   │   ├── page.tsx       # Список
│   │   └── [slug]/        # Сторінка спеціаліста
│   ├── package-9/         # Пакет 9
│   ├── packages-347/      # Пакети 3, 4, 47
│   ├── odk/               # Довідник ОДК
│   ├── penalties/         # Понижуючі коефіцієнти
│   └── api/               # API endpoints
├── components/            # React компоненти
│   ├── layout/            # Header, Footer
│   ├── ui/                # Кнопки, бейджі, інпути
│   └── tables/            # Таблиці (info-pmg style)
├── lib/                   # Утиліти, Supabase client
├── styles/                # CSS
│   └── globals.css        # Tailwind + кастомні стилі
└── public/                # Статичні файли
```

## Ліцензія

Некомерційний проєкт. Створено для підтримки лікарів України.
