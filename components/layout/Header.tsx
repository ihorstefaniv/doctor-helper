'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Menu, X, LogIn } from 'lucide-react'

const navLinks = [
  { href: '/specialists', label: 'Спеціалісти' },
  { href: '/package-9', label: 'Пакет 9' },
  { href: '/packages-347', label: 'Пакети 3, 4, 47' },
  { href: '/odk', label: 'ОДК' },
  { href: '/penalties', label: 'Коефіцієнти' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <span className="font-bold text-lg tracking-tight text-surface-900">
              Доктор<span className="text-brand-600">Хелпер</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link 
                key={link.href} 
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-surface-600 rounded-lg
                         hover:text-surface-900 hover:bg-surface-50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Search toggle */}
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2.5 text-surface-500 hover:text-surface-900 hover:bg-surface-50 
                       rounded-lg transition-colors"
              aria-label="Пошук"
            >
              <Search size={20} />
            </button>

            {/* Login */}
            <Link 
              href="#" 
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm font-medium 
                       text-surface-500 hover:text-surface-900 rounded-lg transition-colors"
            >
              <LogIn size={16} />
              <span>Увійти</span>
            </Link>

            {/* Mobile menu toggle */}
            <button 
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2.5 text-surface-500 hover:text-surface-900 
                       hover:bg-surface-50 rounded-lg transition-colors"
              aria-label="Меню"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search bar (expandable) */}
        {searchOpen && (
          <div className="pb-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400" size={20} />
              <input 
                type="text"
                placeholder="Шукати діагноз, код інтервенції, спеціальність..."
                className="w-full pl-12 pr-4 py-3 bg-surface-50 border border-surface-200 
                         rounded-xl text-sm outline-none focus:border-brand-400 focus:ring-2 
                         focus:ring-brand-100 transition-all"
                autoFocus
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-surface-100 bg-white">
          <nav className="px-4 py-3 space-y-1">
            {navLinks.map(link => (
              <Link 
                key={link.href} 
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-surface-700 
                         rounded-lg hover:bg-surface-50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link 
              href="#"
              className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium 
                       text-brand-600 rounded-lg hover:bg-brand-50 transition-colors"
            >
              <LogIn size={16} />
              Увійти
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
