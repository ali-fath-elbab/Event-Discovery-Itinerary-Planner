import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FaIcon, MaterialIcon } from './Icon.jsx'
import { useAppData } from '../context/AppDataContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import useProfileImage from './profile/useProfileImage.js'

function AccountAvatar({ userId }) {
  const { preview } = useProfileImage('avatar', '', userId)
  return preview ? (
    <img src={preview} alt="" className="h-full w-full rounded-full object-cover" />
  ) : (
    <FaIcon name="user" style="regular" className="text-xs" />
  )
}

const navLinkClass = ({ isActive }) =>
  `hover:text-slate-950 transition ${isActive ? 'font-bold text-slate-950' : ''}`

export default function Navbar({
  search: controlledSearch,
  onSearchChange,
  onSearchSubmit,
}) {
  const [internalSearch, setInternalSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const { activeUser, logout } = useAppData()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const search = controlledSearch ?? internalSearch

  function handleSearchChange(value) {
    if (onSearchChange) onSearchChange(value)
    else setInternalSearch(value)
  }

  function handleSearchSubmit(value) {
    if (onSearchSubmit) {
      onSearchSubmit(value)
      return
    }

    if (value.trim()) navigate(`/events?q=${encodeURIComponent(value.trim())}`)
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleLogout() {
    logout()
    setAccountMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link to="/" className="group flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 font-black text-slate-950 shadow-sm transition group-hover:bg-amber-500">
                <FaIcon name="ticket" className="text-lg" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-950">
                ENTRADA
              </span>
            </Link>

            <div className="relative hidden w-72 items-center md:flex lg:w-96">
              <FaIcon
                name="magnifying-glass"
                className="absolute left-4 text-xs text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => handleSearchChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    handleSearchSubmit(search)
                  }
                }}
                placeholder="Search events, artists, and venues..."
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-xs text-slate-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <div className="hidden items-center gap-6 text-xs font-semibold text-gray-600 lg:flex">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/events" className={navLinkClass}>
                Events
              </NavLink>
              {activeUser && (
                <NavLink to="/dashboard" className={navLinkClass}>
                  Dashboard
                </NavLink>
              )}
              {activeUser?.role === 'admin' && (
                <NavLink to="/create-event" className={navLinkClass}>
                  Create Event
                </NavLink>
              )}
            </div>

            <button
              type="button"
              className="rounded-lg p-2 text-lg text-slate-700 lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              ☰
            </button>

            <div className="relative flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
                }
                aria-pressed={theme === 'dark'}
                title="Toggle theme (T)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-slate-700 transition hover:bg-gray-50"
              >
                <MaterialIcon
                  name={theme === 'dark' ? 'light_mode' : 'dark_mode'}
                  className="text-lg text-amber-500"
                />
              </button>
              <Link
                to={activeUser ? '/profile' : '/login'}
                title="Go to Profile / Login"
                className="flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-amber-500 active:scale-95"
              >
                <span>{activeUser?.name || 'Login / Register'}</span>
              </Link>
              {activeUser ? (
                <>
                  <button
                    type="button"
                    title="Open account menu"
                    aria-label="Open account menu"
                    aria-expanded={accountMenuOpen}
                    aria-haspopup="menu"
                    onClick={() => setAccountMenuOpen((open) => !open)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-slate-700 transition hover:bg-gray-50"
                  >
                    <AccountAvatar key={activeUser.id} userId={activeUser.id} />
                  </button>
                  {accountMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Account menu"
                      className="absolute right-0 top-12 z-50 min-w-36 rounded-xl border border-gray-100 bg-white p-2 text-sm shadow-xl"
                    >
                      <Link
                        to="/profile"
                        role="menuitem"
                        onClick={() => setAccountMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 font-semibold text-slate-700 transition hover:bg-gray-50 hover:text-slate-950"
                      >
                        Profile
                      </Link>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="block w-full rounded-lg px-3 py-2 text-left font-semibold text-slate-700 transition hover:bg-gray-50 hover:text-slate-950"
                      >
                        Log Out
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to="/profile"
                  title="User Profile & Dashboard"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-slate-700 transition hover:bg-gray-50"
                >
                  <FaIcon name="user" style="regular" className="text-xs" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="absolute left-4 right-4 top-[72px] flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-sm shadow-xl lg:hidden">
            <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink to="/events" className={navLinkClass} onClick={closeMenu}>
              Events
            </NavLink>
            {activeUser && (
              <NavLink to="/dashboard" className={navLinkClass} onClick={closeMenu}>
                Dashboard
              </NavLink>
            )}
            {activeUser?.role === 'admin' && (
              <NavLink
                to="/create-event"
                className={navLinkClass}
                onClick={closeMenu}
              >
                Create Event
              </NavLink>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}
