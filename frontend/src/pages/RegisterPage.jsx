import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import RegisterInput from '../components/auth/RegisterInput'
import { useAppData } from '../context/AppDataContext.jsx'

export default function RegisterPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { registerAccount, showToast } = useAppData()
  const [fullName, setFullName] = useState('')
  const [countryCode, setCountryCode] = useState('+20')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [terms, setTerms] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function validateForm() {
    let newErrors = {}

    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    } else if (fullName.trim().length < 3 || fullName.trim().length > 80) {
      newErrors.fullName = 'Name must be between 3 and 80 characters'
    }

    const phoneDigits = phone.replace(/\D/g, '')

    if (!phoneDigits) {
      newErrors.phone = 'Mobile number is required'
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      newErrors.phone = 'Please enter a valid mobile number'
    }

    if (!email.trim()) {
      newErrors.email = 'Email address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 8) {
      newErrors.password = 'Password must contain at least 8 characters'
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (!terms) {
      newErrors.terms = 'You must agree to the terms'
    }

    return newErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) return

    const newErrors = validateForm()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    setIsSubmitting(true)

    try {
      await registerAccount({
        fullName,
        countryCode,
        phone,
        email,
        password,
      })

      showToast(
        'Account created successfully. You are now signed in.',
        'success'
      )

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
          : '/profile',
        { replace: true, state: target?.state },
      )
    } catch (error) {
      showToast(
        error.message || 'Could not create this account.',
        'error'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const heroContent = (
    <>
      <div className="relative z-10 flex items-center justify-between gap-3"></div>

      <div className="relative z-10 my-12">
        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-amber-300">
          Premium Cairo Access
        </p>

        <h1 className="max-w-md text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Where Cairo comes alive tonight.
        </h1>

        <p className="mt-5 max-w-md text-sm leading-6 text-slate-300 sm:text-base">
          Reserve events and discover live entertainment, concerts, theater, and
          festivals across Cairo.
        </p>
      </div>

      <ul className="relative z-10 space-y-5">
        <li className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-500/20 font-bold text-green-400"
          >
            ✓
          </span>

          <span className="text-sm leading-6 text-slate-200">
            Instant e-ticket access for your events.
          </span>
        </li>

        <li className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-500/20 font-bold text-green-400"
          >
            ✓
          </span>

          <span className="text-sm leading-6 text-slate-200">
            Discover verified events and venues.
          </span>
        </li>

        <li className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-500/20 font-bold text-green-400"
          >
            ✓
          </span>

          <span className="text-sm leading-6 text-slate-200">
            Organize your own event itinerary.
          </span>
        </li>
      </ul>
    </>
  )

  return (
    <AuthLayout
      heroContent={heroContent}
      overlayClass="bg-slate-950/80"
      heroMinHeight="min-h-[420px]"
      contentClassName="bg-white px-5 py-6 sm:px-10 sm:py-8 lg:min-h-0 lg:overflow-y-auto lg:px-10 lg:py-7"
    >
      <header className="mb-8 lg:mb-5">
        <div className="mb-7 flex items-center justify-between gap-3 lg:mb-5">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-amber-400 flex items-center justify-center text-slate-950 font-black shadow-sm group-hover:bg-amber-500 transition">
              <i className="fa-solid fa-ticket text-lg"></i>
            </div>

            <span className="text-xl font-extrabold tracking-tight text-slate-950">
              ENTRADA
            </span>
          </Link>
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-3xl">
          Create Your ENTRADA Account
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base lg:mt-2 lg:leading-6">
          Join ENTRADA to discover events, save favorites, and plan your weekends.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-3">
        <button
          type="button"
          className="flex items-center justify-center gap-3 rounded-full bg-slate-100 px-4 py-3 font-semibold transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <i
            className="fa-brands fa-google text-lg text-blue-600"
            aria-hidden="true"
          ></i>
          Sign up with Google
        </button>

        <button
          type="button"
          className="flex items-center justify-center gap-3 rounded-full bg-slate-100 px-4 py-3 font-semibold transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <i
            className="fa-brands fa-apple text-xl text-slate-900"
            aria-hidden="true"
          ></i>
          Sign up with Apple
        </button>
      </div>

      <div className="my-7 flex items-center gap-4 lg:my-5">
        <div className="h-px flex-1 bg-slate-200"></div>

        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
          Or register with
        </span>

        <div className="h-px flex-1 bg-slate-200"></div>
      </div>

      <form onSubmit={handleSubmit} aria-busy={isSubmitting} className="space-y-5 lg:space-y-4" >
        <RegisterInput
          label="Full Legal Name"
          id="full-name"
          name="full-name"
          value={fullName}
          onChange={(event) => {
            setFullName(event.target.value)
            setErrors((previous) => ({ ...previous, fullName: '' }))
          }}
          placeholder="Enter your full name"
          autoComplete="name"
          minLength={3}
          maxLength={80}
          error={errors.fullName}
        />

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
            Egyptian Mobile Number
          </label>

          <div
            className={`flex gap-2 rounded-full bg-slate-100 p-2 lg:p-1 ${
              errors.phone
                ? 'ring-2 ring-red-400'
                : 'focus-within:ring-2 focus-within:ring-amber-400'
            }`}
          >
            <label htmlFor="country-code" className="sr-only">
              Country code
            </label>

            <select
              id="country-code"
              name="country-code"
              value={countryCode}
              onChange={(event) => setCountryCode(event.target.value)}
              className="max-w-24 rounded-full bg-transparent px-2 text-sm outline-none"
            >
              <option value="+20">🇪🇬 +20</option>
              <option value="+971">+971</option>
              <option value="+966">+966</option>
            </select>

            <input
              type="tel"
              id="phone"
              name="phone"
              value={phone}
              onChange={(event) => {
                setPhone(event.target.value)
                setErrors((previous) => ({ ...previous, phone: '' }))
              }}
              placeholder="Enter mobile number"
              autoComplete="tel"
              inputMode="tel"
              required
              className="w-full min-w-0 bg-transparent px-2 text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <p className="mt-2 text-xs leading-5 text-slate-500">
            Enter a mobile number where you can receive updates.
          </p>

          {errors.phone && (
            <p className="mt-2 text-xs leading-5 text-red-600">{errors.phone}</p>
          )}
        </div>

        <RegisterInput
          label="Email Address"
          id="email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setErrors((previous) => ({ ...previous, email: '' }))
          }}
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email}
        />

        <RegisterInput
          label="Password"
          id="password"
          type="password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            setErrors((previous) => ({ ...previous, password: '' }))
          }}
          placeholder="Create a password"
          autoComplete="new-password"
          minLength={8}
          labelRight={
            <span className="text-xs font-semibold text-green-600">
              Create a strong password
            </span>
          }
          error={errors.password}
          hint="Use at least 8 characters."
        />

        <div className="mt-3 grid grid-cols-4 gap-1" aria-hidden="true">
          <div className="h-1 rounded-full bg-slate-200"></div>
          <div className="h-1 rounded-full bg-slate-200"></div>
          <div className="h-1 rounded-full bg-slate-200"></div>
          <div className="h-1 rounded-full bg-slate-200"></div>
        </div>

        <RegisterInput
          label="Confirm Password"
          id="confirm-password"
          type="password"
          value={confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value)
            setErrors((previous) => ({ ...previous, confirmPassword: '' }))
          }}
          placeholder="Enter your password again"
          autoComplete="new-password"
          minLength={8}
          error={errors.confirmPassword}
        />

        <div>
          <label
            htmlFor="terms"
            className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600"
          >
            <input
              type="checkbox"
              id="terms"
              name="terms"
              checked={terms}
              onChange={(event) => {
                setTerms(event.target.checked)
                setErrors((previous) => ({ ...previous, terms: '' }))
              }}
              className="mt-1 h-4 w-4 shrink-0 accent-amber-400"
            />

            <span>
              I agree to ENTRADA's
              <a href="#terms" className="font-semibold text-slate-900 underline">
                {' '}
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#privacy" className="font-semibold text-slate-900 underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>

          {errors.terms && (
            <p className="mt-2 text-xs text-red-600">{errors.terms}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-3 rounded-full bg-amber-400 px-6 py-4 font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-60 lg:py-2"
        >
          {isSubmitting ? 'Creating Account...' : 'Create Account'}

          {!isSubmitting && (
            <span aria-hidden="true">→</span>
          )}
        </button>
      </form>


      <p className="mt-8 text-center text-sm text-slate-500 lg:mt-5 lg:text-base">
        Already have an account?
        <Link
          to="/login"
          state={location.state}
          className="inline-block rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold sm:px-4 sm:text-sm"
        >
          Sign In
        </Link>
      </p>

      <footer className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500 lg:mt-4 lg:text-sm">
        <a href="#privacy" className="hover:underline">
          Privacy Policy
        </a>

        <span aria-hidden="true">•</span>

        <a href="#terms" className="hover:underline">
          Purchase Terms
        </a>

        <span aria-hidden="true">•</span>

        <a href="#help" className="hover:underline">
          Help Center
        </a>
      </footer>
    </AuthLayout>
  )
}
