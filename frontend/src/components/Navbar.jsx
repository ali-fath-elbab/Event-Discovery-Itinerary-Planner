import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaIcon } from './Icon.jsx'
import { useAppData } from '../context/AppDataContext.jsx'

const navLinkClass = ({ isActive }) =>
  `hover:text-slate-950 transition ${isActive ? 'font-bold text-slate-950' : ''}`

export default function Navbar({ search, onSearchChange, onSearchSubmit }) {
  const [language, setLanguage] = useState('EN')
  const { activeUser } = useAppData()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link to="/" className="group flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 font-black text-slate-950 shadow-sm transition group-hover:bg-amber-500">
                <FaIcon name="ticket" className="text-lg" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-950">ENTRADA</span>
            </Link>

            <div className="relative hidden w-72 items-center md:flex lg:w-96">
              <FaIcon name="magnifying-glass" className="absolute left-4 text-xs text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && onSearchSubmit) {
                    event.preventDefault()
                    onSearchSubmit(search)
                  }
                }}
                placeholder="Search events, artists, and venues..."
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-xs text-slate-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <div className="hidden items-center gap-6 text-xs font-semibold text-gray-600 lg:flex">
              <NavLink to="/" end className={navLinkClass}>Home</NavLink>
              <NavLink to="/events" className={navLinkClass}>Events</NavLink>
              <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
              <span className="text-gray-300">|</span>
              <div className="flex cursor-pointer items-center gap-1.5 text-gray-500 transition hover:text-slate-950">
                {['EN', 'AR'].map((code, index) => (
                  <span key={code} className="flex items-center gap-1.5">
                    {index > 0 && <span className="text-gray-300">/</span>}
                    <button
                      type="button"
                      onClick={() => setLanguage(code)}
                      className={language === code ? 'font-bold text-slate-950' : ''}
                    >
                      {code}
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                to="/register"
                title="Go to Dashboard / Login"
                className="flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-amber-500 active:scale-95"
              >
                <span>{activeUser?.name || 'Login / Register'}</span>
              </Link>
              <Link
                to="/profile"
                title="User Profile & Dashboard"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-slate-700 transition hover:bg-gray-50"
              >
                {activeUser?.name?.slice(0, 1).toUpperCase() || <FaIcon name="user" style="regular" className="text-xs" />}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
