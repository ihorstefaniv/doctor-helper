import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const specialists = [
  { slug: 'kardiolog', name: 'Кардіолог', odk: '5 — Система кровообігу', classes: 'Кардіологія' },
  { slug: 'nevrolog', name: 'Невролог', odk: '1 — Нервова система', classes: 'Неврологія' },
  { slug: 'oftalmolog', name: 'Офтальмолог', odk: '2 — Захворювання ока', classes: 'Офтальмологія' },
  { slug: 'otolaryngolog', name: 'Отоларинголог', odk: '3 — Вухо, ніс, горло', classes: 'Оториноларингологія' },
  { slug: 'gastroenterolog', name: 'Гастроентеролог', odk: '6 — Травна система', classes: 'Гастроентерологія' },
  { slug: 'endokrynolog', name: 'Ендокринолог', odk: '10 — Ендокринні розлади', classes: 'Ендокринологія' },
  { slug: 'urolog', name: 'Уролог', odk: '11, 12 — Сечовивідні шляхи', classes: 'Урологія' },
  { slug: 'akusher-ginekolog', name: 'Акушер-гінеколог', odk: '13 — Жіноча репродуктивна система', classes: 'Гінекологія' },
  { slug: 'travmatolog', name: 'Травматолог', odk: '8 — Опорно-руховий апарат', classes: 'Ортопедія' },
  { slug: 'hirurg', name: 'Хірург', odk: '6, 7, 8, 9', classes: 'Хірургія' },
  { slug: 'proktolog', name: 'Проктолог', odk: '6 — Травна система', classes: 'Хірургія' },
  { slug: 'infektsionist', name: 'Інфекціоніст / Фтизіатр', odk: '18 — Інфекційні хвороби', classes: 'Інфекційні хвороби' },
  { slug: 'psyholog', name: 'Психолог / Психотерапевт', odk: '19 — Психічні розлади', classes: 'Психіатрія, Психологія' },
  { slug: 'terapevt', name: 'Терапевт', odk: '5 — Система кровообігу', classes: 'Геріатрія' },
  { slug: 'endoskopist', name: 'Ендоскопіст', odk: '6, 7', classes: 'Ендоскопія' },
  { slug: 'uzd', name: 'УЗД-спеціаліст', odk: 'Всі', classes: 'Ультразвукове дослідження' },
  { slug: 'rentgenolog', name: 'Рентгенолог', odk: 'Всі', classes: 'Рентген, КТ, МРТ' },
  { slug: 'funk-diagnostyka', name: 'Функціональна діагностика', odk: 'Всі', classes: 'Клінічні інструментальні' },
]

export default function SpecialistsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-surface-900 tracking-tight mb-3">
          Спеціалісти
        </h1>
        <p className="text-lg text-surface-500 max-w-2xl">
          Оберіть свою спеціальність — побачте всі доступні послуги, коди інтервенцій, 
          коефіцієнти та правила обліку
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {specialists.map(spec => (
          <Link 
            key={spec.slug} 
            href={`/specialists/${spec.slug}`}
            className="card group"
          >
            <h3 className="text-lg font-semibold text-surface-900 mb-2 
                         group-hover:text-brand-600 transition-colors">
              {spec.name}
            </h3>
            <div className="space-y-1.5 text-sm text-surface-500">
              <div>
                <span className="text-surface-400">ОДК:</span>{' '}
                <span>{spec.odk}</span>
              </div>
              <div>
                <span className="text-surface-400">Класи:</span>{' '}
                <span>{spec.classes}</span>
              </div>
            </div>
            <ArrowRight 
              size={16} 
              className="absolute bottom-6 right-6 text-surface-300 
                       group-hover:text-brand-500 group-hover:translate-x-1 transition-all" 
            />
          </Link>
        ))}
      </div>
    </div>
  )
}
