
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  initialFormData,
  initialTicketTiers,
  categories,
  venues
} from '../data/createEventData'

import EventBasicInfo from '../components/create-event/EventBasicInfo'
import EventSchedule from '../components/create-event/EventSchedule'
import EventTicketSection from '../components/create-event/EventTicketSection'
import EventMediaSection from '../components/create-event/EventMediaSection'
import EventOrganizerSection from '../components/create-event/EventOrganizerSection'
import EventPreviewSidebar from '../components/create-event/EventPreviewSidebar'
import { useAppData } from '../context/AppDataContext.jsx'

function getSavedDraft(userId) {
  try {
    const draft = localStorage.getItem('entradaEventDraft')
    const parsed = draft ? JSON.parse(draft) : null
    return parsed && (!parsed.creatorId || parsed.creatorId === userId) ? parsed : null
  } catch {
    return null
  }
}

function CreateEventHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-6">
            <Link to="/" className="group flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 font-black text-slate-950 shadow-sm transition group-hover:bg-amber-500">
                <i className="fa-solid fa-ticket text-lg"></i>
              </div>

              <span className="text-xl font-extrabold tracking-tight text-slate-950">
                ENTRADA
              </span>
            </Link>

            <div className="relative hidden w-72 items-center md:flex lg:w-96">
              <i className="fa-solid fa-magnifying-glass absolute left-4 text-xs text-gray-400"></i>

              <input
                type="text"
                placeholder="Search events, artists, and venues..."
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-xs text-slate-800 placeholder-gray-400 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <div className="hidden items-center gap-6 text-xs font-semibold text-gray-600 lg:flex">
              <Link to="/" className="transition hover:text-slate-950">
                Home
              </Link>

              <Link to="/events" className="transition hover:text-slate-950">
                Events
              </Link>

              <Link to="/dashboard" className="transition hover:text-slate-950">
                Dashboard
              </Link>

              <span className="text-gray-300">|</span>

              <div className="flex cursor-pointer items-center gap-1.5 text-gray-500 transition hover:text-slate-950">
                <span>EN</span>
                <span className="text-gray-300">/</span>
                <span>AR</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                to="/login"
                className="flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-amber-500 active:scale-95"
                title="Go to Login"
              >
                <span>Login / Register</span>
              </Link>

              <Link
                to="/profile"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-slate-700 transition hover:bg-gray-50"
                title="Profile"
              >
                <i className="fa-regular fa-user text-xs"></i>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

function CreateEventSteps() {
  return (
    <nav
      className="mb-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-3"
      aria-label="Event creation steps"
    >
      <ol className="flex min-w-max items-center gap-3 sm:gap-5">

        <li className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 font-bold">
            1
          </span>

          <span>
            <span className="block text-xs text-slate-500">STEP 1</span>
            <span className="text-sm font-semibold">Basic Info</span>
          </span>
        </li>

        <li className="flex items-center gap-2 px-2 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 font-bold">
            2
          </span>

          <span>
            <span className="block text-xs text-slate-500">STEP 2</span>
            <span className="text-sm font-semibold">Venue & Date</span>
          </span>
        </li>

        <li className="flex items-center gap-2 px-2 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 font-bold">
            3
          </span>

          <span>
            <span className="block text-xs text-slate-500">STEP 3</span>
            <span className="text-sm font-semibold">Ticket Tiers</span>
          </span>
        </li>

        <li className="flex items-center gap-2 px-2 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 font-bold">
            4
          </span>

          <span>
            <span className="block text-xs text-slate-500">STEP 4</span>
            <span className="text-sm font-semibold">Media</span>
          </span>
        </li>

        <li className="flex items-center gap-2 px-2 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 font-bold">
            5
          </span>

          <span>
            <span className="block text-xs text-slate-500">STEP 5</span>
            <span className="text-sm font-semibold">Payout & Legal</span>
          </span>
        </li>

      </ol>
    </nav>
  )
}

function CreateEventFooter() {
  return (
    <footer
      id="footer-section"
      className="mt-16 w-full border-t border-gray-100 bg-white pt-16 pb-12 text-xs text-gray-500"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-10 border-b border-gray-100 pb-12 md:grid-cols-2 lg:grid-cols-12">

          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 font-black text-slate-950 shadow-sm">
                <i className="fa-solid fa-ticket text-sm"></i>
              </div>

              <span className="text-lg font-extrabold tracking-tight text-slate-950">
                ENTRADA
              </span>
            </div>

            <p className="max-w-sm text-xs leading-relaxed text-gray-500">
              Your premier ticketing destination for live concerts, theater,
              sports, and cultural entertainment.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Tickets on Sale
            </h4>

            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/events" className="transition hover:text-slate-950">
                  All Tickets on Sale
                </Link>
              </li>

              <li>
                <Link to="/events" className="transition hover:text-slate-950">
                  Hot Events
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Company
            </h4>

            <ul className="space-y-2 text-xs">
              <li><a href="#" className="transition hover:text-slate-950">About Us</a></li>
              <li><a href="#" className="transition hover:text-slate-950">Contact Us</a></li>
              <li><a href="#" className="transition hover:text-slate-950">Careers</a></li>
              <li><a href="#" className="transition hover:text-slate-950">Policies</a></li>
              <li><a href="#" className="transition hover:text-slate-950">Privacy Policy</a></li>
              <li><a href="#" className="transition hover:text-slate-950">FAQs</a></li>
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-gray-100 bg-gray-50/80 p-5">
              <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
                Need some help?
              </h4>

              <p className="mb-4 text-xs text-gray-500">
                Contact our team anytime for dedicated ticket assistance.
              </p>

              <div className="mb-4 flex flex-wrap items-center gap-2">
                <a
                  href="tel:16826"
                  className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:border-gray-300"
                >
                  <i className="fa-solid fa-phone text-emerald-600"></i>
                  <span>Call Center</span>
                </a>

                <a
                  href="#"
                  className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:border-gray-300"
                >
                  <i className="fa-solid fa-comments text-amber-600"></i>
                  <span>Live Chat</span>
                </a>
              </div>

              <div className="flex items-center gap-2 border-t border-gray-200/60 pt-2">
                <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100" aria-label="Website">
                  <i className="fa-solid fa-globe text-xs"></i>
                </a>

                <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100" aria-label="Instagram">
                  <i className="fa-brands fa-instagram text-xs"></i>
                </a>

                <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100" aria-label="TikTok">
                  <i className="fa-brands fa-tiktok text-xs"></i>
                </a>

                <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-100" aria-label="Facebook">
                  <i className="fa-brands fa-facebook text-xs"></i>
                </a>
              </div>
            </div>
          </div>

        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-gray-400 sm:flex-row">
          <p>© ENTRADA 2026 - All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a href="#" className="transition hover:text-slate-700">Privacy</a>
            <a href="#" className="transition hover:text-slate-700">Terms</a>
            <a href="#" className="transition hover:text-slate-700">Support</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default function CreateEventPage() {
  const navigate = useNavigate()
  const { activeUser, saveEvent: savePublishedEvent, saveDraft: saveEventDraft } = useAppData()
  const [savedDraft] = useState(() => getSavedDraft(activeUser?.id))
  const eventIdRef = useRef(savedDraft?.id || `event-${Date.now()}-${Math.random().toString(36).slice(2)}`)

  const [formData, setFormData] = useState(() => ({
    ...initialFormData,
    ...savedDraft?.formData,
    languages: Array.isArray(savedDraft?.formData?.languages)
      ? savedDraft.formData.languages
      : [...initialFormData.languages]
  }))

  const [ticketTiers, setTicketTiers] = useState(() =>
    Array.isArray(savedDraft?.ticketTiers) && savedDraft.ticketTiers.length > 0
      ? savedDraft.ticketTiers
      : initialTicketTiers.map((tier) => ({ ...tier }))
  )

  const [heroPosterPreview, setHeroPosterPreview] = useState('')
  const [heroPosterFile, setHeroPosterFile] = useState(null)
  const [heroPosterName, setHeroPosterName] = useState(
    savedDraft?.heroPosterName || ''
  )
  const [squarePosterName, setSquarePosterName] = useState(
    savedDraft?.squarePosterName || ''
  )

  const [errors, setErrors] = useState([])
  const [feedback, setFeedback] = useState('')
  const [feedbackType, setFeedbackType] = useState('success')

  useEffect(() => {
    return () => {
      if (heroPosterPreview) {
        URL.revokeObjectURL(heroPosterPreview)
      }
    }
  }, [heroPosterPreview])

  useEffect(() => {
    if (errors.length > 0) {
      document
        .getElementById('create-event-errors')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        })
    }
  }, [errors])

  function handleChange(event) {
    const { name, value, type, checked } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  function handleLanguageChange(event) {
    const { value, checked } = event.target

    setFormData((previous) => {
      const languages = checked
        ? [...previous.languages, value]
        : previous.languages.filter((language) => language !== value)

      return {
        ...previous,
        languages
      }
    })
  }

  function handleTierChange(tierId, field, value) {
    setTicketTiers((previous) =>
      previous.map((tier) =>
        tier.id === tierId
          ? { ...tier, [field]: value }
          : tier
      )
    )
  }

  function addTicketTier() {
    const newTier = {
      id: `extra-${Date.now()}`,
      name: `Additional Ticket Tier ${ticketTiers.length - 1}`,
      description: 'Additional ticket access',
      badge: '● Added',
      badgeClass: 'bg-slate-200 text-slate-700',
      price: '',
      quantity: ''
    }

    setTicketTiers((previous) => [...previous, newTier])
  }

  function removeTicketTier(tierId) {
    setTicketTiers((previous) =>
      previous.filter((tier) => tier.id !== tierId)
    )
  }

  function handlePosterChange(event, posterType) {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp']

    if (!allowedTypes.includes(file.type)) {
      setFeedback('Please select a PNG, JPG or WEBP image.')
      setFeedbackType('error')
      event.target.value = ''
      return
    }

    if (posterType === 'hero') {
      setHeroPosterName(file.name)
      setHeroPosterFile(file)
      setHeroPosterPreview(URL.createObjectURL(file))
    } else {
      setSquarePosterName(file.name)
    }

    setFeedback('Image selected successfully.')
    setFeedbackType('success')
  }

  function hasDraftContent() {
    const eventFields = [
      formData.eventTitle,
      formData.tagline,
      formData.description,
      formData.eventDate,
      formData.doorsOpen,
      formData.eventStart,
      formData.eventEnd,
      formData.venue,
      formData.organizerName,
      formData.organizerEmail
    ]

    const hasEventDetails = eventFields.some(
      (value) => String(value ?? '').trim() !== ''
    )

    const hasTicketDetails = ticketTiers.some(
      (tier) =>
        String(tier.price ?? '').trim() !== '' ||
        String(tier.quantity ?? '').trim() !== ''
    )

    const hasPoster = Boolean(heroPosterName || squarePosterName)

    return hasEventDetails || hasTicketDetails || hasPoster
  }

  function saveDraft() {
    if (!hasDraftContent()) {
      setFeedback('Nothing to save yet. Enter some event details first.')
      setFeedbackType('warning')
      return
    }

    try {
      const draft = {
        id: eventIdRef.current,
        formData,
        ticketTiers,
        heroPosterName,
        squarePosterName,
        updatedAt: new Date().toISOString()
      }

      saveEventDraft(draft)

      setErrors([])
      setFeedback('Draft saved successfully on this device.')
      setFeedbackType('success')
    } catch {
      setFeedback('Could not save the draft. Please check your browser storage.')
      setFeedbackType('error')
    }
  }

  function validateForm() {
    const newErrors = []

    if (!formData.eventTitle.trim()) {
      newErrors.push('Event title is required.')
    }

    if (!formData.description.trim()) {
      newErrors.push('Full event description is required.')
    }

    if (!formData.eventDate) {
      newErrors.push('Event date is required.')
    }

    if (!formData.doorsOpen) {
      newErrors.push('Doors open time is required.')
    }

    if (!formData.eventStart) {
      newErrors.push('Event start time is required.')
    }

    if (!formData.eventEnd) {
      newErrors.push('Event end time is required.')
    }

    if (
      formData.eventFormat === 'single' &&
      formData.eventStart &&
      formData.eventEnd &&
      formData.eventEnd <= formData.eventStart
    ) {
      newErrors.push('For a single-day event, end time must be after start time.')
    }

    if (
      formData.eventFormat === 'single' &&
      formData.doorsOpen &&
      formData.eventStart &&
      formData.doorsOpen > formData.eventStart
    ) {
      newErrors.push('Doors opening time must be before the event start time.')
    }

    if (!formData.venue) {
      newErrors.push('Please select a Cairo venue.')
    }

    if (!formData.organizerName.trim()) {
      newErrors.push('Organizer name is required.')
    }

    if (!formData.organizerEmail.trim()) {
      newErrors.push('Organizer email is required.')
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.organizerEmail.trim())
    ) {
      newErrors.push('Please enter a valid organizer email.')
    }

    if (ticketTiers.length === 0) {
      newErrors.push('Add at least one ticket tier.')
    }

    ticketTiers.forEach((tier) => {
      const price = Number(tier.price)
      const quantity = Number(tier.quantity)

      if (
        String(tier.price).trim() === '' ||
        !Number.isFinite(price) ||
        price < 0
      ) {
        newErrors.push(`${tier.name}: enter a valid ticket price.`)
      }

      if (
        String(tier.quantity).trim() === '' ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        newErrors.push(`${tier.name}: quantity must be a whole number of at least 1.`)
      }
    })

    if (!formData.legalConfirmation) {
      newErrors.push('Please confirm the event details and media permissions.')
    }

    return newErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setFeedback('')

    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (validationErrors.length > 0) {
      setFeedback(
        `Please complete the ${validationErrors.length} item(s) listed above before submitting.`
      )
      setFeedbackType('error')
      return
    }

    try {

      const totalInventory = ticketTiers.reduce(
        (total, tier) => total + Number(tier.quantity),
        0
      )

      const grossRevenue = ticketTiers.reduce(
        (total, tier) =>
          total + Number(tier.price) * Number(tier.quantity),
        0
      )

      const newEvent = {
        id: eventIdRef.current,
        ...formData,
        ticketTiers: ticketTiers.map((tier) => ({
          ...tier,
          price: Number(tier.price),
          quantity: Number(tier.quantity)
        })),
        totalInventory,
        grossRevenue,
        heroPosterName,
        squarePosterName,
        status: 'pending-review',
        createdAt: new Date().toISOString()
      }

      await savePublishedEvent(newEvent, heroPosterFile)

      setErrors([])
      setFeedback('Event published successfully.')
      setFeedbackType('success')
      navigate('/events')
    } catch {
      setFeedback('Could not submit the event. Please check your browser storage.')
      setFeedbackType('error')
    }
  }

  function showPreview() {
    document.getElementById('buyer-preview')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    })
  }

  return (
    <div
      id="top"
      className="min-h-screen bg-slate-50 font-sans text-slate-900"
      style={{
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
      }}
    >
      <CreateEventHeader />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:py-8">

        <section className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs text-slate-500">
              Home / Organizer Hub / Create New Event
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-extrabold sm:text-3xl">
                Create & Publish New Event
              </h1>

              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                ● Draft
              </span>
            </div>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Submit your live concert, standup comedy, festival,
              or theatrical performance to ENTRADA.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={showPreview}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-100"
            >
              Preview
            </button>

            <button
              type="button"
              onClick={saveDraft}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-100"
            >
              Save Draft
            </button>

            <button
              type="submit"
              form="create-event-form"
              className="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-amber-300"
            >
              Publish Now →
            </button>
          </div>
        </section>

        <CreateEventSteps />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          <form
            id="create-event-form"
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 lg:col-span-2"
          >
            {errors.length > 0 && (
              <div
                id="create-event-errors"
                className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <p className="mb-2 font-bold">
                  Please check the following information:
                </p>

                <ul className="list-inside list-disc space-y-1">
                  {errors.map((error, index) => (
                    <li key={`${index}-${error}`}>{error}</li>
                  ))}
                </ul>
              </div>
            )}

            <EventBasicInfo
              formData={formData}
              categories={categories}
              onChange={handleChange}
              onLanguageChange={handleLanguageChange}
            />

            <EventSchedule
              formData={formData}
              venues={venues}
              onChange={handleChange}
            />

            <EventTicketSection
              ticketTiers={ticketTiers}
              onTierChange={handleTierChange}
              onAddTier={addTicketTier}
              onRemoveTier={removeTicketTier}
            />

            <EventMediaSection
              heroPosterName={heroPosterName}
              squarePosterName={squarePosterName}
              onPosterChange={handlePosterChange}
            />

            <EventOrganizerSection
              formData={formData}
              onChange={handleChange}
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={saveDraft}
                className="rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold hover:bg-slate-100"
              >
                Save Draft
              </button>

              <button
                type="submit"
                className="rounded-full bg-amber-400 px-6 py-3 font-bold text-slate-950 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                Submit Event for Review →
              </button>
            </div>
          </form>

          <EventPreviewSidebar
            formData={formData}
            ticketTiers={ticketTiers}
            heroPosterPreview={heroPosterPreview}
          />

        </div>
      </main>

      <CreateEventFooter />

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-4 right-4 z-[100] flex max-w-sm items-start gap-3 rounded-2xl border p-4 text-sm shadow-lg ${
            feedbackType === 'success'
              ? 'border-green-200 bg-green-50 text-green-800'
              : feedbackType === 'warning'
                ? 'border-amber-200 bg-amber-50 text-amber-900'
                : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          <p className="flex-1">{feedback}</p>

          <button
            type="button"
            onClick={() => setFeedback('')}
            aria-label="Close notification"
            className="font-bold"
          >
            ×
          </button>
        </div>
      )}
    </div>
  )
}
