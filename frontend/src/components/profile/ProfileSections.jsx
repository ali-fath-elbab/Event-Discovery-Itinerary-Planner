import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const sections = [
  { id: 'personal-info', label: 'Personal Info & Security', icon: 'badge' },
  {
    id: 'ticketing-preferences',
    label: 'Ticketing Preferences & Venues',
    icon: 'theater_comedy',
  },
  {
    id: 'payment-methods',
    label: 'Saved Payment Methods & Meeza',
    icon: 'credit_card',
  },
  {
    id: 'notifications',
    label: 'Notification Settings',
    icon: 'notifications_active',
  },
]

const controlClass =
  'flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold sm:text-sm'
const inactiveClass =
  'text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900'

export default function ProfileSections({ onHistory }) {
  const { hash } = useLocation()
  const current = hash.slice(1) || 'personal-info'

  useEffect(() => {
    if (hash)
      document.getElementById(current)?.scrollIntoView({ behavior: 'smooth' })
  }, [current, hash])

  return (
    <nav
      className="w-full overflow-x-auto pb-1"
      aria-label="Profile navigation sections"
    >
      <div className="flex min-w-full w-max items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm lg:min-w-0">
        {sections.map(({ id, label, icon }) => (
          <Link
            key={id}
            to={'#' + id}
            aria-current={current === id ? 'location' : undefined}
            onClick={() => {
              if (hash === '#' + id)
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
            }}
            className={
              controlClass +
              ' ' +
              (current === id
                ? 'bg-slate-900 text-white shadow-sm transition-all'
                : inactiveClass)
            }
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              {icon}
            </span>
            <span>{label}</span>
          </Link>
        ))}
        <button
          type="button"
          onClick={onHistory}
          className={controlClass + ' ' + inactiveClass}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            receipt_long
          </span>
          <span>Order History &amp; Invoices</span>
        </button>
      </div>
    </nav>
  )
}
