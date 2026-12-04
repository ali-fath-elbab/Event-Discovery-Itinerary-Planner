import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import useProfileStorage from './useProfileStorage.js'
import { useAppData } from '../../context/AppDataContext.jsx'

export default function ProfileNavbar({ fixed = false }) {
  const [search, setSearch] = useState('')
  const [settings, saveSettings] = useProfileStorage('entrada.profile.navbar', { language: 'en' })
  const [language, setLanguage] = useState(settings.language)
  const navigate = useNavigate()
  const { activeUser } = useAppData()

  function handleSearch(event) {
    if (event.key === 'Enter' && search.trim()) navigate('/events?q=' + encodeURIComponent(search.trim()))
  }

  function changeLanguage(value) {
    setLanguage(value)
    try {
      saveSettings({ language: value })
    } catch {
      // The current selection still works for this visit.
    }
  }

  return (
    <header className={fixed
      ? 'fixed top-0 left-0 right-0 w-full z-50 bg-surface-card/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]'
      : 'sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md'}>
        <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">

                <div className="flex items-center gap-6">
                    <NavLink to="/" end className="flex items-center gap-2.5 group">
                        <div
                            className="w-10 h-10 rounded-xl bg-amber-400 flex items-center justify-center text-slate-950 font-black shadow-sm group-hover:bg-amber-500 transition">
                            <i className="fa-solid fa-ticket text-lg" aria-hidden="true" />
                        </div>
                        <span className="text-xl font-extrabold tracking-tight text-slate-950">ENTRADA</span>
                    </NavLink>

                    <div className="hidden md:flex items-center relative w-72 lg:w-96">
                        <i className="fa-solid fa-magnifying-glass absolute left-4 text-gray-400 text-xs" aria-hidden="true" />
                        <input type="text" aria-label="Search events, artists, and venues" value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={handleSearch} placeholder="Search events, artists, and venues..." className="w-full pl-10 pr-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 text-xs text-slate-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white transition" />
                    </div>
                </div>

                <div className="flex items-center gap-3 sm:gap-6">
                    <div className="hidden lg:flex items-center gap-6 text-xs font-semibold text-gray-600">
                        <NavLink to="/events" className="hover:text-slate-950 transition">Events</NavLink>
                        <NavLink to="/dashboard" className="hover:text-slate-950 transition">Dashboard</NavLink>
                        <NavLink to="/create-event" className="hover:text-slate-950 transition">Create Event</NavLink>
                        <span className="text-gray-300">|</span>
                        <div
                            className="flex items-center gap-1.5 cursor-pointer text-gray-500 hover:text-slate-950 transition">
                            <button type="button" aria-pressed={language === "en"} onClick={() => changeLanguage("en")}>EN</button>
                            <span className="text-gray-300">/</span>
                            <button type="button" aria-pressed={language === "ar"} onClick={() => changeLanguage("ar")}>AR</button>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <NavLink to="/register"
                            className="px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-sm transition active:scale-95"
                            title="Go to Dashboard / Login">
                            <span>{activeUser?.name || 'Login / Register'}</span>
                        </NavLink>
                        <NavLink to="/profile"
                            className={"w-9 h-9 rounded-full border border-gray-200 hover:bg-gray-50 flex items-center justify-center text-slate-700 transition " + (fixed ? "bg-white" : "bg-amber-400")}
                            title="User Profile & Dashboard" aria-label="Profile">
                            {activeUser?.name?.slice(0, 1).toUpperCase() || <i className="fa-regular fa-user text-xs" aria-hidden="true" />}
                        </NavLink>
                    </div>
                </div>

            </div>
        </nav>

    </header>
  )
}
