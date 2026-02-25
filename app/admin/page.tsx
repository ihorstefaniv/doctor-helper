// app/admin/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { Lock, Loader2, Database, MessageSquare, AlertTriangle, Upload } from 'lucide-react'

export default function AdminPage() {
  // Стан для екрану входу
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true) // Початкове завантаження
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Стан для самої адмінки
  const [activeTab, setActiveTab] = useState('news')

  // Перевірка, чи ми вже авторизовані (перевіряємо куку через сервер)
  useEffect(() => {
    // В реальному проекті тут краще зробити окремий GET API-роут для перевірки сесії, 
    // але для MVP ми просто прибираємо лоадер і показуємо форму
    setIsLoading(false)
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (res.ok) {
        setIsAuthenticated(true)
      } else {
        setError('Невірний пароль')
      }
    } catch (err) {
      setError('Сталася помилка. Спробуйте ще раз.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // --- ЕКРАН ЗАВАНТАЖЕННЯ ---
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-brand-500" size={32} /></div>
  }

  // --- ЕКРАН ВХОДУ ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-surface-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-surface-200">
          <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center mx-auto mb-6">
            <Lock size={24} />
          </div>
          <h1 className="text-2xl font-bold text-center text-surface-900 mb-2">Вхід для адміністратора</h1>
          <p className="text-center text-surface-500 mb-8">Введіть пароль з файлу .env.local</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ваш пароль..."
                className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : 'Увійти в Пульт'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  // --- ЕКРАН АДМІНКИ (ПУЛЬТ УПРАВЛІННЯ) ---
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-surface-900 mb-8">Пульт управління ПМГ</h1>
      
      <div className="flex gap-2 mb-8 border-b border-surface-200 pb-4 overflow-x-auto">
        <button onClick={() => setActiveTab('news')} className={`px-4 py-2 font-medium rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'news' ? 'bg-brand-100 text-brand-700' : 'text-surface-600 hover:bg-surface-50'}`}>
          <MessageSquare size={18} /> Новини
        </button>
        <button onClick={() => setActiveTab('data')} className={`px-4 py-2 font-medium rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'data' ? 'bg-emerald-100 text-emerald-800' : 'text-surface-600 hover:bg-surface-50'}`}>
          <Database size={18} /> База (Excel/PDF)
        </button>
      </div>

      <div className="bg-white border border-surface-200 rounded-2xl p-6 shadow-sm">
        {activeTab === 'news' && (
          <div>
            <h2 className="text-xl font-bold mb-4">Управління новинами</h2>
            <p className="text-surface-500 mb-4">Тут ви зможете додавати новини, які одразу з'являться на головній сторінці.</p>
            {/* Місце для форми додавання новин */}
          </div>
        )}

        {activeTab === 'data' && (
          <div>
            <h2 className="text-xl font-bold mb-6">Оновлення довідників</h2>
            <div className="border-2 border-dashed border-surface-200 rounded-xl p-10 text-center hover:border-brand-400 transition-colors cursor-pointer">
              <Upload size={32} className="mx-auto text-brand-500 mb-3" />
              <p className="text-lg font-medium text-surface-900">Завантажити новий ОДК_v1_1.xlsx або Амбулятор.xlsx</p>
              <p className="text-sm text-surface-500 mt-2">Система автоматично оновить дані у базі Supabase.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}