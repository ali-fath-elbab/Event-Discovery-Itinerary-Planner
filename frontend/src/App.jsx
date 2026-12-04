import { NavLink } from 'react-router-dom'
import AppRouter from './routes/AppRouter.jsx'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <nav aria-label="Main navigation" className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <NavLink to="/" end className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight" aria-label="ENTRADA home">
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-xl bg-amber-400 text-lg shadow-sm">🎟</span>
            ENTRADA
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `rounded-full px-4 py-2 text-sm font-bold transition ${isActive ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-amber-100'}`
            }
          >
            Profile
          </NavLink>
        </nav>
      </header>
      <AppRouter />
    </div>
  )
}
