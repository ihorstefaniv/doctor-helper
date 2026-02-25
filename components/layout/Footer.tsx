'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, ExternalLink, Send } from 'lucide-react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      // TODO: integrate with Supabase / Resend
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="bg-surface-900 text-surface-300 mt-auto no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                Доктор<span className="text-brand-400">Хелпер</span>
              </span>
            </div>
            <p className="text-sm text-surface-400 leading-relaxed mb-5">
              Зрозумілі правила обліку медичних послуг ПМГ для кожного лікаря. 
              Довідник, пошук, коефіцієнти, інтервенції.
            </p>
            <a 
              href="https://send.monobank.ua/jar/" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface-800 
                       hover:bg-surface-700 rounded-xl text-sm font-medium text-white 
                       transition-colors"
            >
              <Heart size={16} className="text-red-400" />
              Підтримати проєкт
            </a>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Довідник
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/specialists', label: 'Спеціалісти' },
                { href: '/package-9', label: 'Пакет 9 — Амбулаторна допомога' },
                { href: '/packages-347', label: 'Пакети 3, 4, 47 — Стаціонар' },
                { href: '/odk', label: 'ОДК — Довідник діагнозів' },
                { href: '/penalties', label: 'Понижуючі коефіцієнти' },
              ].map(link => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-surface-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Sources */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Першоджерела
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: 'https://zakon.rada.gov.ua/laws/show/1808-2025-п', label: 'Постанова №1808' },
                { href: 'https://nszu.gov.ua', label: 'НСЗУ' },
                { href: 'https://ehealth.gov.ua', label: 'eHealth (ЕСОЗ)' },
                { href: 'https://info-pmg.com', label: 'info-pmg.com' },
              ].map(link => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-surface-400 
                             hover:text-white transition-colors"
                  >
                    {link.label}
                    <ExternalLink size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Оновлення на email
            </h3>
            <p className="text-sm text-surface-400 mb-4">
              Отримуйте сповіщення про зміни в ПМГ та нові роз&apos;яснення НСЗУ.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm text-emerald-400">
                <span>✓</span> Ви підписані!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input 
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  required
                  className="flex-1 min-w-0 px-3 py-2.5 bg-surface-800 border border-surface-700 
                           rounded-lg text-sm text-white placeholder:text-surface-500
                           outline-none focus:border-brand-500 transition-colors"
                />
                <button 
                  type="submit"
                  className="px-3 py-2.5 bg-brand-600 hover:bg-brand-500 rounded-lg 
                           text-white transition-colors shrink-0"
                  aria-label="Підписатись"
                >
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-surface-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-surface-500 text-center sm:text-left">
              Ресурс має довідковий характер і подає інформацію у зручному вигляді. 
              Під час роботи завжди звіряйте інформацію з офіційними першоджерелами.
            </p>
            <p className="text-xs text-surface-600 shrink-0">
              © {new Date().getFullYear()} ДокторХелпер
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
