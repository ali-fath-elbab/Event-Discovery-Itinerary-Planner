import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import AuthInput from '../components/auth/AuthInput'
import { useAppData } from '../context/AppDataContext.jsx'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { loginAccount, showToast } = useAppData()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) return

    const newErrors = {}

    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    setIsSubmitting(true)

    try {
      await loginAccount(email, password, remember)

      showToast('Signed in successfully!', 'success')

      const from = location.state?.from

      const target =
        typeof from?.pathname === 'string' &&
        from.pathname.startsWith('/') &&
        !from.pathname.startsWith('//')
          ? from
          : null

      navigate(
        target
          ? target.pathname + (target.search || '') + (target.hash || '')
          : '/',
        { replace: true, state: target?.state },
      )
    } catch (error) {
      showToast(
        error.message || 'Incorrect email or password',
        'error',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const heroContent = (
    <>
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3"></div>

      <div className="relative z-10 my-12">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
          ENTRADA Tickets & Passes
        </p>

        <h2 className="max-w-md text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          The pulse of Cairo's live entertainment, all in one pass.
        </h2>

        <p className="mt-5 max-w-md text-sm leading-6 text-slate-300 sm:text-base">
          Curated theater, historic opera galas, and mega-festivals across Zamalek,
          New Cairo, and the Citadel.
        </p>

        <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
          <div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
            <p className="text-2xl font-extrabold text-amber-300">99.8%</p>
            <p className="mt-1 text-xs font-semibold text-slate-300">
              Verified Gate Entry
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
            <p className="text-2xl font-extrabold text-amber-300">Instant</p>
            <p className="mt-1 text-xs font-semibold text-slate-300">
              Ticket Access
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/20 font-bold text-amber-300">
            EG
          </div>

          <div>
            <p className="text-sm font-bold">Cairo Culture & Stage Collective</p>
            <p className="mt-1 text-xs text-slate-300">Entertainment for everyone</p>
          </div>
        </div>

        <p className="text-sm font-bold text-green-400">✓ Official Hub</p>
      </div>
    </>
  )

  return (
    <AuthLayout
      heroContent={heroContent}
      overlayClass="bg-gradient-to-br from-slate-950/95 via-slate-950/75 to-slate-900/90"
      heroMinHeight="min-h-[430px]"
    >
      <div className="mb-9 flex items-center justify-between gap-3 lg:mb-3">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-sm transition hover:bg-amber-500">
            <i className="fa-solid fa-ticket text-lg"></i>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-950">
            ENTRADA
          </span>
        </Link>
      </div>

      <div className="mb-8 lg:mb-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Welcome Back to ENTRADA
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
          Sign in to manage your bookings, download e-tickets, and discover curated
          Cairo events.
        </p>
      </div>

      <form onSubmit={handleSubmit} aria-busy={isSubmitting} className="space-y-5 lg:space-y-3">
        <AuthInput
          label="Email Address"
          id="email"
          type="email"
          value={email}
          onChange={(value) => {
            setEmail(value)
            setErrors((previous) => ({
              ...previous,
              email: '',
            }))
          }}
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email}
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5 shrink-0 text-slate-500"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          }
        />

        <AuthInput
          label="Password"
          id="password"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(value) => {
            setPassword(value)
            setErrors((previous) => ({
              ...previous,
              password: '',
            }))
          }}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password}
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5 shrink-0 text-slate-500"
            >
              <circle cx="8" cy="15" r="4" />
              <path d="m11 12 9-9 2 2-3 3 2 2-3 3-2-2-2 2" />
            </svg>
          }
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="shrink-0 text-sm text-slate-500"
              aria-label="Toggle password visibility"
            >
              ◉
            </button>
          }
        />

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <label
            htmlFor="remember"
            className="flex cursor-pointer items-center gap-2 text-slate-700"
          >
            <input
              type="checkbox"
              id="remember"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-4 w-4 accent-amber-400"
            />
            Remember me
          </label>

          <a
            href="#forgot-password"
            className="font-semibold text-amber-700 underline-offset-4 transition-colors hover:text-amber-900 hover:underline"
          >
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-3 rounded-full bg-amber-400 px-6 py-4 font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-60 lg:py-2.5"
        >
          {isSubmitting ? 'Signing In...' : 'Sign In'}
          {!isSubmitting && <span aria-hidden="true">→</span>}
        </button>
      </form>

      <div className="my-7 flex items-center gap-4 lg:my-2">
        <div className="h-px flex-1 bg-slate-200"></div>
        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
          Or continue with
        </span>
        <div className="h-px flex-1 bg-slate-200"></div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          className="flex items-center justify-center gap-3 rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-200"
        >
          <i
            className="fa-brands fa-google text-lg text-blue-600"
            aria-hidden="true"
          ></i>
          Google
        </button>

        <button
          type="button"
          className="flex items-center justify-center gap-3 rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-200"
        >
          <i
            className="fa-brands fa-apple text-lg text-slate-900"
            aria-hidden="true"
          ></i>
          Apple
        </button>
      </div>

      <a
        href="#one-time-password"
        className="mt-6 flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-slate-800 transition-colors hover:text-amber-700"
      >
        <span className="text-lg text-amber-500">▯</span>
        Sign in with One-Time Password (OTP)
      </a>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-full bg-slate-100 px-4 py-4 text-sm lg:mt-3 lg:py-2">
        <span className="text-slate-500">Don't have an ENTRADA account?</span>

        <Link
          to="/register"
          state={location.state}
          className="font-bold text-amber-800 transition-colors hover:text-amber-950 hover:underline"
        >
          Create account ↗
        </Link>
      </div>

      <p className="mt-5 text-center text-xs leading-5 text-slate-500 lg:mt-2">
        By signing in, you agree to ENTRADA's
        <a href="#terms" className="font-medium underline underline-offset-2">
          {' '}
          Terms of Use
        </a>{' '}
        and{' '}
        <a href="#privacy" className="font-medium underline underline-offset-2">
          Privacy Policy
        </a>
        .
      </p>
    </AuthLayout>
  )
}
