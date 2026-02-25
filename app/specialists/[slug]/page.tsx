'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  ChevronDown, ChevronRight, Printer, Download, 
  AlertTriangle, Info, ArrowLeft 
} from 'lucide-react'

// TODO: Replace with Supabase data fetch by slug
// This is Кардіолог example data from parsed PDFs
const specialistData = {
  kardiolog: {
    name: 'Кардіолог',
    odk: [{ id: '5', name: 'Захворювання і розлади системи кровообігу' }],
    services: [
      {
        name: 'Консультування та лікування',
        classes: [
          {
            name: 'Кардіологія',
            coefficient: 1.29,
            price: 199.95,
            odk: '5',
            maxPerMonth: 2,
            interventions: [
              { code: 'K67002', name: 'Консультація Кардіолога', isKey: true },
              { code: 'K67001', name: 'Консультація Кардіоревматолога дитячого', isKey: true },
              { code: '96066-00', name: 'Профілактичне консультування або навчання', isKey: false },
              { code: '96067-00', name: 'Консультування або навчання щодо харчування/раціону', isKey: false },
              { code: '96072-00', name: 'Консультування щодо призначених/самостійно обраних ліків', isKey: false },
              { code: '96075-00', name: 'Консультування щодо догляду за собою/самообслуговування', isKey: false },
              { code: '96022-00', name: 'Оцінка підтримання здоров\'я або одужання', isKey: false },
              { code: '96026-00', name: 'Оцінка споживання їжі (режиму харчування)', isKey: false },
              { code: '96027-00', name: 'Спостереження за прийомом лікарських засобів', isKey: false },
              { code: '90762-00', name: 'План лікування фармакотерапії, початковий курс', isKey: false },
              { code: '90762-01', name: 'План лікування фармакотерапії, повторний курс', isKey: false },
            ],
          },
        ],
      },
      {
        name: 'Інструментальна діагностика',
        classes: [
          {
            name: 'Ультразвукове дослідження',
            coefficient: 1.66,
            price: 257.30,
            odk: 'всі',
            maxPerMonth: null,
            interventions: [
              { code: '55113-00', name: 'ЕхоКГ (М-режим та 2D у реальному часі)', isKey: true },
              { code: '55118-00', name: 'Через стравохідне УЗД серця у реальному часі', isKey: true },
            ],
          },
          {
            name: 'Клінічні інструментальні дослідження',
            coefficient: 2.0,
            price: 310.00,
            odk: 'всі',
            maxPerMonth: null,
            interventions: [
              { code: '11700-00', name: 'Інша електрокардіографія [ЕКГ]', isKey: true },
              { code: '11708-00', name: 'Амбулаторне безперервне записування ЕКГ', isKey: false },
              { code: '11709-00', name: 'Холтерівське амбулаторне записування ЕКГ', isKey: true },
              { code: '11712-00', name: 'Велоергометрія', isKey: true },
              { code: '11600-00', name: 'Моніторинг тиску крові в порожнинах серця', isKey: false },
              { code: '11600-03', name: 'Системний моніторинг артеріального тиску', isKey: false },
              { code: '11713-00', name: 'Запис усереднених сигналів ЕКГ', isKey: false },
              { code: '11721-03', name: 'Тестування кардіостимулятора', isKey: false },
              { code: '11727-00', name: 'Тестування кардіодефібрилятора', isKey: false },
              { code: '12203-00', name: 'Полісомнографія', isKey: false },
              { code: '11000-00', name: 'Електроенцефалографія', isKey: false },
            ],
          },
        ],
      },
      {
        name: 'Процедури',
        classes: [
          {
            name: 'Амбулаторна хірургія',
            coefficient: 3.80,
            price: 589.00,
            odk: '',
            maxPerMonth: null,
            interventions: [
              { code: '38285-00', name: 'Введення імплантованого підшкірно контролюючого приладу', isKey: true },
              { code: '38286-00', name: 'Видалення імплантованого підшкірно контролюючого приладу', isKey: true },
            ],
          },
          {
            name: 'Медичні процедури',
            coefficient: 2.50,
            price: 387.50,
            odk: '',
            maxPerMonth: null,
            interventions: [
              { code: '38285-01', name: 'Ревізія імплантованого підшкірно контролюючого приладу', isKey: true },
              { code: '13400-00', name: 'Кардіоверсія', isKey: true },
            ],
          },
        ],
      },
    ],
    penalties: [
      {
        value: '0,8',
        severity: 'high',
        title: 'Менше 50% послуг за направленнями від ПМД',
        description: 'Застосовується до глобальної ставки, якщо частка послуг за направленнями від лікарів первинної допомоги нижче 50%. Переконайтесь, що пацієнт має електронне направлення від сімейного лікаря.',
      },
      {
        value: '0,6',
        severity: 'critical',
        title: 'Невідповідність вимогам комплексності',
        description: 'Якщо кількість медичних записів менше 120 послуг за сервісом «Консультування та лікування» або менше 60 за сервісом «Процедури» за розрахунковий період.',
      },
      {
        value: '0,8',
        severity: 'medium',
        title: 'УЗД: більше 1,21 дослідження на пацієнта',
        description: 'Застосовується до класу «Ультразвукове дослідження», якщо середня кількість УЗД на одного пацієнта перевищує 1,21 за розрахунковий період.',
      },
    ],
    rules: [
      'Не більше 2 послуг одного класу на одного пацієнта в місяць в межах сервісу «Консультування та лікування»',
      'Для епізоду «Профілактика» — коефіцієнт 0,9, одна послуга за класом на одного дорослого в місяць',
      'Для надкластерних закладів — коефіцієнт 2 за консультування в рамках епізодів «Лікування» та «Діагностика»',
      'Послуга не оплачується, якщо в цей день пацієнта госпіталізовано до цього ж закладу',
    ],
  },
}

export default function SpecialistPage({ params }: { params: { slug: string } }) {
  const data = specialistData[params.slug as keyof typeof specialistData]
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({})
  const [expandedClasses, setExpandedClasses] = useState<Record<string, boolean>>({})

  if (!data) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 text-center">
        <h1 className="text-2xl font-bold text-surface-900 mb-4">
          Сторінка спеціаліста готується
        </h1>
        <p className="text-surface-500 mb-6">
          Дані для цієї спеціальності будуть додані найближчим часом
        </p>
        <Link href="/specialists" className="text-brand-600 hover:text-brand-700 font-medium">
          ← Повернутись до списку
        </Link>
      </div>
    )
  }

  const toggleService = (name: string) => {
    setExpandedServices(prev => ({ ...prev, [name]: !prev[name] }))
  }

  const toggleClass = (key: string) => {
    setExpandedClasses(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Breadcrumb */}
      <Link 
        href="/specialists" 
        className="inline-flex items-center gap-1.5 text-sm text-surface-500 
                 hover:text-brand-600 mb-6 transition-colors"
      >
        <ArrowLeft size={14} />
        Спеціалісти
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-surface-900 tracking-tight mb-2">
            {data.name}
          </h1>
          <div className="flex flex-wrap gap-2">
            {data.odk.map(o => (
              <Link 
                key={o.id} 
                href={`/odk?filter=${o.id}`}
                className="badge badge-updated"
              >
                ОДК {o.id}: {o.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex gap-2 no-print shrink-0">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-surface-600 
                     bg-surface-50 hover:bg-surface-100 rounded-lg transition-colors"
          >
            <Printer size={16} />
            Друк
          </button>
          <button 
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-surface-600 
                     bg-surface-50 hover:bg-surface-100 rounded-lg transition-colors"
          >
            <Download size={16} />
            PDF
          </button>
        </div>
      </div>

      {/* === SERVICES TABLE (info-pmg style) === */}
      <section className="mb-12">
        <h2 className="section-heading mb-4">Послуги</h2>
        
        <div className="border border-surface-200 rounded-xl overflow-hidden">
          {data.services.map(service => {
            const sKey = service.name
            const sExpanded = expandedServices[sKey] !== false // default open

            return (
              <div key={sKey}>
                {/* Service header */}
                <button
                  onClick={() => toggleService(sKey)}
                  className="w-full flex items-center gap-3 px-5 py-3.5 bg-surface-50 
                           hover:bg-surface-100 border-b border-surface-200 transition-colors 
                           text-left"
                >
                  {sExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  <span className="font-semibold text-surface-800">
                    Сервіс: {service.name}
                  </span>
                  <span className="ml-auto text-xs text-surface-400">
                    {service.classes.length} {service.classes.length === 1 ? 'клас' : 'класів'}
                  </span>
                </button>

                {/* Classes within service */}
                {sExpanded && service.classes.map(cls => {
                  const cKey = `${sKey}-${cls.name}`
                  const cExpanded = expandedClasses[cKey] !== undefined 
                    ? expandedClasses[cKey] 
                    : false

                  return (
                    <div key={cKey}>
                      {/* Class row */}
                      <button
                        onClick={() => toggleClass(cKey)}
                        className="w-full flex items-center gap-3 px-5 py-3 pl-10 
                                 hover:bg-brand-50/50 border-b border-surface-100 
                                 transition-colors text-left"
                      >
                        {cExpanded ? (
                          <ChevronDown size={16} className="text-brand-500" />
                        ) : (
                          <ChevronRight size={16} className="text-surface-400" />
                        )}
                        <span className="font-medium text-surface-800">{cls.name}</span>
                        <span className="coef ml-2">×{cls.coefficient}</span>
                        <span className="ml-auto price">{cls.price.toFixed(2)} грн</span>
                      </button>

                      {/* Interventions table */}
                      {cExpanded && (
                        <div className="bg-white border-b border-surface-100">
                          <table className="data-table">
                            <thead>
                              <tr>
                                <th className="w-28">Код</th>
                                <th>Назва інтервенції</th>
                              </tr>
                            </thead>
                            <tbody>
                              {cls.interventions.map(int => (
                                <tr key={int.code}>
                                  <td>
                                    <code className="font-mono text-xs text-brand-700 
                                                   bg-brand-50 px-1.5 py-0.5 rounded">
                                      {int.code}
                                    </code>
                                  </td>
                                  <td className={int.isKey ? 'font-medium text-surface-900' : 'text-surface-600'}>
                                    {int.name}
                                    {int.isKey && (
                                      <span className="ml-2 text-xs text-brand-500">●</span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          {cls.maxPerMonth && (
                            <div className="px-5 py-2.5 bg-amber-50 border-t border-amber-200 
                                          text-xs text-amber-800 flex items-center gap-2">
                              <Info size={14} />
                              Не більше {cls.maxPerMonth} послуг на пацієнта в місяць
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>

        <p className="mt-3 text-xs text-surface-400 flex items-center gap-1.5">
          <span className="text-brand-500">●</span> — ключові інтервенції (консультації, основні дослідження)
        </p>
      </section>

      {/* === PENALTIES === */}
      <section className="mb-12">
        <h2 className="section-heading mb-4 flex items-center gap-2">
          <AlertTriangle size={22} className="text-amber-500" />
          Понижуючі коефіцієнти
        </h2>
        <div className="space-y-3">
          {data.penalties.map((p, i) => (
            <div 
              key={i} 
              className={`p-5 rounded-xl border-l-4 ${
                p.severity === 'critical' 
                  ? 'bg-red-50 border-red-400' 
                  : p.severity === 'high'
                  ? 'bg-amber-50 border-amber-400'
                  : 'bg-surface-50 border-surface-300'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="coef-penalty text-base font-semibold">{p.value}</span>
                <span className="font-semibold text-surface-900">{p.title}</span>
              </div>
              <p className="text-sm text-surface-600 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* === RULES === */}
      <section className="mb-12">
        <h2 className="section-heading mb-4 flex items-center gap-2">
          <Info size={22} className="text-brand-500" />
          Правила та обмеження
        </h2>
        <div className="space-y-2.5">
          {data.rules.map((rule, i) => (
            <div key={i} className="flex gap-3 p-4 bg-surface-50 rounded-xl">
              <span className="shrink-0 w-6 h-6 bg-brand-100 text-brand-700 rounded-full 
                            flex items-center justify-center text-xs font-semibold">
                {i + 1}
              </span>
              <p className="text-sm text-surface-700 leading-relaxed">{rule}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
