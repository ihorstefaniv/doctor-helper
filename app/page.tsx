'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Search, Users, FileText, Database, BookOpen, 
  AlertTriangle, ArrowRight, Sparkles, Clock 
} from 'lucide-react'

// Дані для навігаційних карток
const sections = [
  {
    href: '/specialists',
    icon: Users,
    title: 'Спеціалісти',
    desc: 'Послуги, коди та правила для кожної спеціальності',
    color: 'text-brand-600 bg-brand-50',
  },
  {
    href: '/package-9',
    icon: FileText,
    title: 'Пакет 9',
    desc: 'Амбулаторна допомога: сервіси, класи, коефіцієнти',
    color: 'text-emerald-600 bg-emerald-50',
  },
  {
    href: '/packages-347',
    icon: FileText,
    title: 'Пакети 3, 4, 47',
    desc: 'Стаціонар: ДСГ, вагові коефіцієнти, правила',
    color: 'text-violet-600 bg-violet-50',
  },
  {
    href: '/odk',
    icon: Database,
    title: 'ОДК',
    desc: '15 000+ діагнозів: пошук по коду та назві',
    color: 'text-amber-600 bg-amber-50',
  },
  {
    href: '#',
    icon: BookOpen,
    title: 'Довідка діагнозів',
    desc: 'Медичний довідник зрозумілою мовою (МКХ-10)',
    color: 'text-cyan-600 bg-cyan-50',
    soon: true,
  },
  {
    href: '/penalties',
    icon: AlertTriangle,
    title: 'Коефіцієнти',
    desc: 'Що зменшує оплату і як цього уникнути',
    color: 'text-red-600 bg-red-50',
  },
]

// Оновлення на основі рішення Уряду про ПМГ-2026
const updates = [
  {
    date: '31.12.2025',
    badge: 'Нове',
    badgeClass: 'bg-emerald-100 text-emerald-800',
    text: 'Введено новий пакет «Медична допомога дітям до 4 років, які потребують постійного спостереження». Капітаційна ставка — 34 600 грн/місяць.',
  },
  {
    date: '31.12.2025',
    badge: 'Оновлено',
    badgeClass: 'bg-brand-100 text-brand-800',
    text: 'Збільшено тарифи: коронарне шунтування (до 205,6 тис. грн), базова капітаційна ставка ПМД зросла до 1007,3 грн.',
  },
  {
    date: '31.12.2025',
    badge: 'Важливо',
    badgeClass: 'bg-amber-100 text-amber-800',
    text: 'Бюджет ПМГ-2026 розширено до 191,6 млрд грн. Головні пріоритети: інсульти, інфаркти та реабілітація після травм війни (6,97 млрд грн).',
  },
]

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Тут пізніше додамо роутинг на сторінку результатів пошуку
    console.log('Шукаємо:', searchQuery)
  }

  return (
    <div className="bg-surface-0 min-h-screen pb-16">
      {/* Hero Section - "Google-style" пошук */}
      <section className="relative overflow-hidden pt-16 pb-12 sm:pt-24 sm:pb-16 border-b border-surface-100 bg-gradient-to-b from-brand-50/40 to-white">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-brand-200 rounded-full text-sm font-medium text-brand-700 shadow-sm">
              <Sparkles size={14} className="text-brand-500" />
              ПМГ 2026 — Постанова №1808
            </div>
          </div>
          
          {/* Title */}
          <h1 className="text-center text-4xl sm:text-5xl lg:text-6xl font-extrabold text-surface-900 tracking-tight leading-[1.15] mb-6">
            Довідник правил <br />
            <span className="text-brand-600">обліку послуг ПМГ</span>
          </h1>
          
          <p className="text-center text-lg sm:text-xl text-surface-500 max-w-2xl mx-auto mb-10">
            Зрозумілі правила для кожного лікаря — сервіси, класи, коефіцієнти, інтервенції та коди МКХ-10 в одному місці.
          </p>

          {/* Search Input */}
          <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-surface-400 group-focus-within:text-brand-500 transition-colors" size={22} />
            <input 
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Шукати діагноз (I10), код (11700-00), або спеціальність..."
              className="w-full pl-14 pr-12 py-4 text-lg bg-white border-2 border-surface-200 rounded-2xl outline-none transition-all shadow-sm hover:border-brand-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
            />
            {searchQuery && (
              <button 
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 p-1 bg-surface-100 text-surface-500 hover:text-surface-700 rounded-full transition-colors"
              >
                ✕
              </button>
            )}
          </form>

          {/* Quick hints */}
          <div className="flex flex-wrap justify-center gap-2.5 mt-6">
            {['I10', 'K67002', 'Кардіолог', 'ОДК 5', 'КТ'].map(hint => (
              <button 
                key={hint}
                onClick={() => setSearchQuery(hint)}
                className="px-3.5 py-1.5 text-sm font-medium text-surface-500 bg-white border border-surface-200 rounded-lg hover:border-brand-300 hover:text-brand-600 transition-all shadow-sm"
              >
                {hint}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Navigation Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sections.map(section => (
            <Link 
              key={section.title} 
              href={section.href}
              className="group relative bg-white border border-surface-200 rounded-2xl p-6 transition-all duration-200 hover:border-brand-300 hover:shadow-md block"
            >
              {section.soon && (
                <span className="absolute top-5 right-5 px-2.5 py-1 bg-surface-100 text-surface-600 text-xs font-semibold rounded-md">
                  В розробці
                </span>
              )}
              <div className={`w-12 h-12 rounded-xl ${section.color} flex items-center justify-center mb-5`}>
                <section.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-surface-900 mb-2 group-hover:text-brand-600 transition-colors">
                {section.title}
              </h3>
              <p className="text-surface-500 leading-relaxed">
                {section.desc}
              </p>
              <ArrowRight 
                size={18} 
                className="absolute bottom-6 right-6 text-surface-300 group-hover:text-brand-500 group-hover:translate-x-1 transition-all" 
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Updates / News Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-surface-100 rounded-lg flex items-center justify-center text-surface-500">
            <Clock size={20} />
          </div>
          <h2 className="text-2xl font-bold text-surface-900 tracking-tight">Останні оновлення</h2>
        </div>
        
        <div className="space-y-4">
          {updates.map((update, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5 p-5 bg-white border border-surface-200 rounded-2xl hover:border-surface-300 transition-colors">
              <div className="flex items-center gap-3 shrink-0 sm:w-48">
                <span className="text-sm font-mono font-medium text-surface-500">{update.date}</span>
                <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wide ${update.badgeClass}`}>
                  {update.badge}
                </span>
              </div>
              <p className="text-surface-700 leading-relaxed">
                {update.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}