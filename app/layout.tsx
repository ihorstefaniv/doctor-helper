import '@/styles/globals.css'
import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Доктор Хелпер — Довідник правил обліку послуг ПМГ',
  description: 'Зрозумілі правила обліку медичних послуг для кожного лікаря. Пакет 9, пакети 3/4/47, ОДК, коефіцієнти, інтервенції.',
  keywords: 'ПМГ 2026, НСЗУ, пакет 9, амбулаторна допомога, ОДК, коефіцієнти, медичні послуги',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
