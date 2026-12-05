import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import initialData from '../data/initialData.json'
import { searchableEvents } from '../data/events.js'
import { normalizeEvent, publicSeedEvents } from '../data/eventCatalog.js'
import {
  readImageAsset,
  saveImageAsset,
  fileToObjectUrl,
} from '../data/imageStorage.js'
import { deleteProfileImage } from '../components/profile/profileImageStorage.js'

const AppDataContext = createContext(null)
const USERS_KEY = 'entradaUsers'
const ACTIVE_KEY = 'entradaCurrentUser'
const EVENTS_KEY = 'entradaEvents'
const DRAFT_KEY = 'entradaEventDraft'
const PROFILES_KEY = 'entradaProfiles'
const PREFS_KEY = 'entradaPreferences'
const BOOKINGS_KEY = 'entradaBookings'
const SAVED_KEY = 'entradaSavedEvents'
const ITINERARY_KEY = 'entradaItineraries'
const DELETED_EVENTS_KEY = 'entradaDeletedEventIds'

function read(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value ?? fallback
  } catch {
    return fallback
  }
}

function readActiveUser() {
  try {
    return JSON.parse(
      sessionStorage.getItem(ACTIVE_KEY) ||
        localStorage.getItem(ACTIVE_KEY) ||
        'null',
    )
  } catch {
    return null
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function stableId(prefix) {
  let id = crypto.randomUUID?.()
  if (!id) {
    id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
  }
  return `${prefix}-${id}`
}

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export function AppDataProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const current = read(USERS_KEY, [])
    const hasAdmin = current.some(
      (user) => user.email === initialData.demoAdmin.email,
    )
    if (hasAdmin) {
      return current
    }
    return [...current, initialData.demoAdmin]
  })
  const [activeUser, setActiveUser] = useState(readActiveUser)
  const [authReady, setAuthReady] = useState(false)
  const [storedEvents, setStoredEvents] = useState(() => read(EVENTS_KEY, []))
  const [deletedEventIds, setDeletedEventIds] = useState(() =>
    read(DELETED_EVENTS_KEY, []),
  )
  const [profiles, setProfiles] = useState(() => read(PROFILES_KEY, {}))
  const [preferences, setPreferences] = useState(() => read(PREFS_KEY, {}))
  const [bookings, setBookings] = useState(() => read(BOOKINGS_KEY, []))
  const [savedEvents, setSavedEvents] = useState(() => read(SAVED_KEY, []))
  const [itineraries, setItineraries] = useState(() => read(ITINERARY_KEY, []))
  const [imageUrls, setImageUrls] = useState({})

  useEffect(() => {
    let cancelled = false
    async function migrate() {
      const nextUsers = []
      for (const user of users) {
        if (!user?.email) continue
        const role =
          user.role ||
          (user.email.toLowerCase() === initialData.demoAdmin.email
            ? 'admin'
            : 'user')
        const updatedUser = {
          ...user,
          id: String(user.id || stableId('user')),
          role,
        }
        if (!user.passwordHash && user.password) {
          updatedUser.passwordHash = await hashPassword(user.password)
          updatedUser.password = undefined
        }
        nextUsers.push(updatedUser)
      }
      if (!nextUsers.some((user) => user.email === initialData.demoAdmin.email))
        nextUsers.push(initialData.demoAdmin)
      if (cancelled) return
      write(USERS_KEY, nextUsers)
      setUsers(nextUsers)
      if (activeUser) {
        const account = nextUsers.find(
          (user) =>
            String(user.id) === String(activeUser.id) &&
            user.email === activeUser.email,
        )
        if (account)
          setActiveUser({
            id: String(account.id),
            name: account.name,
            email: account.email,
            role: account.role,
          })
        else {
          localStorage.removeItem(ACTIVE_KEY)
          sessionStorage.removeItem(ACTIVE_KEY)
          setActiveUser(null)
        }
      }
      const migratedEvents = storedEvents.map((event) => ({
        ...event,
        id: String(event.id || stableId('event')),
        creatorId: event.creatorId || activeUser?.id || null,
      }))
      write(EVENTS_KEY, migratedEvents)
      setStoredEvents(migratedEvents)
    }
    migrate()
      .catch(() => {
        if (!cancelled) setActiveUser(null)
      })
      .finally(() => {
        if (!cancelled) setAuthReady(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    write(PROFILES_KEY, profiles)
  }, [profiles])
  useEffect(() => {
    write(PREFS_KEY, preferences)
  }, [preferences])
  useEffect(() => {
    write(BOOKINGS_KEY, bookings)
  }, [bookings])
  useEffect(() => {
    write(SAVED_KEY, savedEvents)
  }, [savedEvents])
  useEffect(() => {
    write(ITINERARY_KEY, itineraries)
  }, [itineraries])

  useEffect(() => {
    if (!authReady || !activeUser) return
    const account = profiles[activeUser.id]
    if (!account) {
      const user = users.find((item) => String(item.id) === String(activeUser.id))
      setProfiles((current) => ({
        ...current,
        [activeUser.id]: {
          fullName: activeUser.name,
          email: activeUser.email,
          phone: user?.phone || '',
          birthDate: '',
          identity: '',
          language: 'en',
        },
      }))
    }
    if (!preferences[activeUser.id])
      setPreferences((current) => ({
        ...current,
        [activeUser.id]: {
          ...initialData.preferenceDefaults,
          defaultPayment: '',
          paymentMethods: [],
          paymentMethodsInitialized: true,
        },
      }))
  }, [activeUser, authReady])

  useEffect(() => {
    let cancelled = false
    Promise.all(
      storedEvents
        .filter((event) => event.imageRef)
        .map(async (event) => {
          const blob = await readImageAsset(event.imageRef).catch(() => null)
          return [event.id, fileToObjectUrl(blob)]
        }),
    ).then((entries) => {
      if (cancelled) return
      setImageUrls((current) => ({
        ...current,
        ...Object.fromEntries(entries.filter(([, url]) => url)),
      }))
    })
    return () => {
      cancelled = true
    }
  }, [storedEvents])

  const events = useMemo(() => {
    const byId = new Map()
    for (const event of publicSeedEvents) {
      byId.set(String(event.id), normalizeEvent(event))
    }
    for (const event of storedEvents) {
      if (event.status !== 'draft') {
        byId.set(String(event.id), normalizeEvent(event, imageUrls[event.id]))
      }
    }
    return [...byId.values()].filter(
      (event) => !deletedEventIds.includes(String(event.id)),
    )
  }, [storedEvents, imageUrls, deletedEventIds])
  const seedEvents = useMemo(
    () =>
      publicSeedEvents
        .map((event) => events.find((item) => item.id === String(event.id)))
        .filter(Boolean),
    [events],
  )
  const publishedEvents = useMemo(
    () =>
      events.filter(
        (event) =>
          !publicSeedEvents.some((seed) => String(seed.id) === String(event.id)),
      ),
    [events],
  )

  function getEventById(id) {
    const eventId = String(id)
    if (deletedEventIds.includes(eventId)) return null
    const event = events.find((item) => item.id === eventId)
    if (event) return event
    const legacy = searchableEvents.find((item) => String(item.id) === eventId)
    if (legacy) {
      return normalizeEvent(legacy)
    }
    return null
  }

  async function registerAccount(details) {
    const email = details.email.trim().toLowerCase()
    if (users.some((user) => user.email.toLowerCase() === email))
      throw new Error('An account with this email already exists')
    const user = {
      id: stableId('user'),
      name: details.fullName.trim(),
      email,
      countryCode: details.countryCode,
      phone: details.phone.trim(),
      passwordHash: await hashPassword(details.password),
      role: 'user',
    }
    const next = [...users, user]
    write(USERS_KEY, next)
    setUsers(next)
    await loginAccount(email, details.password, true, next)
    return user
  }

  async function loginAccount(
    emailInput,
    password,
    remember = false,
    sourceUsers = users,
  ) {
    const email = emailInput.trim().toLowerCase()
    const user = sourceUsers.find((item) => item.email.toLowerCase() === email)
    if (!user || !password) throw new Error('Incorrect email or password')
    const storedHash =
      user.passwordHash || (user.password ? await hashPassword(user.password) : null)
    const passwordHash = await hashPassword(password)
    if (!storedHash || passwordHash !== storedHash)
      throw new Error('Incorrect email or password')
    const normalized = {
      id: String(user.id),
      name: user.name,
      email: user.email,
      role: user.role || 'user',
    }
    if (user.password) {
      const next = sourceUsers.map((item) =>
        item.id === user.id ? { ...item, passwordHash, password: undefined } : item,
      )
      write(USERS_KEY, next)
      setUsers(next)
    }
    if (remember) {
      localStorage.setItem(ACTIVE_KEY, JSON.stringify(normalized))
      sessionStorage.removeItem(ACTIVE_KEY)
    } else {
      sessionStorage.setItem(ACTIVE_KEY, JSON.stringify(normalized))
      localStorage.removeItem(ACTIVE_KEY)
    }
    setActiveUser(normalized)
    return normalized
  }

  function logout() {
    localStorage.removeItem(ACTIVE_KEY)
    sessionStorage.removeItem(ACTIVE_KEY)
    setActiveUser(null)
  }

  async function deleteAccount() {
    if (!activeUser) throw new Error('No signed-in account is active.')

    const accountId = String(activeUser.id)
    const accountEmail = activeUser.email?.trim().toLowerCase()
    const nextUsers = users.filter(
      (user) =>
        String(user.id) !== accountId &&
        user.email?.trim().toLowerCase() !== accountEmail,
    )
    const nextProfiles = { ...profiles }
    const nextPreferences = { ...preferences }
    delete nextProfiles[accountId]
    delete nextPreferences[accountId]
    const nextSavedEvents = savedEvents.filter((item) => item.userId !== accountId)
    const nextItineraries = itineraries.filter((item) => item.userId !== accountId)

    const draft = read(DRAFT_KEY, null)
    if (draft?.creatorId === accountId) localStorage.removeItem(DRAFT_KEY)

    await Promise.all([
      deleteProfileImage(`${accountId}:avatar`),
      deleteProfileImage(`${accountId}:cover`),
    ])

    write(USERS_KEY, nextUsers)
    write(PROFILES_KEY, nextProfiles)
    write(PREFS_KEY, nextPreferences)
    write(SAVED_KEY, nextSavedEvents)
    write(ITINERARY_KEY, nextItineraries)
    localStorage.removeItem(ACTIVE_KEY)
    sessionStorage.removeItem(ACTIVE_KEY)
    setUsers(nextUsers)
    setProfiles(nextProfiles)
    setPreferences(nextPreferences)
    setSavedEvents(nextSavedEvents)
    setItineraries(nextItineraries)
    setActiveUser(null)
  }

  async function saveEvent(event, imageBlob) {
    if (activeUser?.role !== 'admin') throw new Error('Admin access required')
    const id = String(event.id || stableId('event'))
    const imageRef = imageBlob ? `event:${id}:cover` : event.imageRef
    if (imageBlob) await saveImageAsset(imageRef, imageBlob)
    const record = {
      ...event,
      id,
      imageRef,
      creatorId: event.creatorId || activeUser?.id || null,
      status: 'published',
    }
    const next = [...storedEvents.filter((item) => String(item.id) !== id), record]
    write(EVENTS_KEY, next)
    setStoredEvents(next)
    window.dispatchEvent(new Event('entrada-events-updated'))
    return record
  }

  async function updateEvent(id, changes, imageBlob) {
    if (activeUser?.role !== 'admin') throw new Error('Admin access required')
    const original = events.find((event) => event.id === String(id))
    if (!original) throw new Error('Event not found')
    const imageRef = imageBlob ? `event:${id}:cover` : original.imageRef
    if (imageBlob) await saveImageAsset(imageRef, imageBlob)
    const record = { ...original, ...changes, id: String(id), imageRef }
    if (changes.eventDate || changes.eventStart) delete record.dateLabel
    if (changes.ticketTiers) delete record.priceValue
    const next = [
      ...storedEvents.filter((event) => String(event.id) !== String(id)),
      record,
    ]
    write(EVENTS_KEY, next)
    setStoredEvents(next)
  }

  function deleteEvent(id) {
    if (activeUser?.role !== 'admin') throw new Error('Admin access required')
    const next = [...new Set([...deletedEventIds, String(id)])]
    write(DELETED_EVENTS_KEY, next)
    setDeletedEventIds(next)
  }

  function saveDraft(draft) {
    if (activeUser?.role !== 'admin') throw new Error('Admin access required')
    write(DRAFT_KEY, {
      ...draft,
      id: String(draft.id || stableId('draft')),
      creatorId: activeUser?.id || null,
      status: 'draft',
    })
  }

  function updateProfile(next) {
    if (!activeUser) throw new Error('Please sign in first.')
    setProfiles((current) => ({
      ...current,
      [activeUser.id]: { ...current[activeUser.id], ...next },
    }))
  }

  function updatePreferences(next) {
    if (!activeUser) throw new Error('Please sign in first.')
    setPreferences((current) => ({
      ...current,
      [activeUser.id]: { ...current[activeUser.id], ...next },
    }))
  }

  function confirmBooking(booking) {
    if (!activeUser) throw new Error('Please sign in before confirming a booking.')
    const record = {
      ...booking,
      eventId: booking.eventId ?? booking.event?.id ?? null,
      id: booking.id || stableId('booking'),
      userId: activeUser.id,
      createdAt: new Date().toISOString(),
    }
    setBookings((current) => [...current, record])
    return record
  }

  function toggleSavedEvent(event) {
    if (!activeUser) throw new Error('Please sign in first.')
    setSavedEvents((current) => {
      const isSaved = current.some((item) => {
        return (
          item.userId === activeUser.id && String(item.eventId) === String(event.id)
        )
      })
      if (isSaved) {
        return current.filter((item) => {
          return !(
            item.userId === activeUser.id &&
            String(item.eventId) === String(event.id)
          )
        })
      }
      return [...current, { userId: activeUser.id, eventId: event.id, event }]
    })
  }

  const value = {
    activeUser,
    authReady,
    users: activeUser?.role === 'admin' ? users : [],
    events,
    seedEvents,
    publishedEvents,
    getEventById,
    promoCodes: initialData.promoCodes,
    bookings: bookings.filter((item) => activeUser && item.userId === activeUser.id),
    allBookings: activeUser?.role === 'admin' ? bookings : [],
    savedEvents: savedEvents.filter(
      (item) => activeUser && item.userId === activeUser.id,
    ),
    itineraries: itineraries.filter(
      (item) => activeUser && item.userId === activeUser.id,
    ),
    profile: activeUser ? profiles[activeUser.id] || null : null,
    preferences: activeUser ? preferences[activeUser.id] || null : null,
    registerAccount,
    loginAccount,
    logout,
    deleteAccount,
    saveEvent,
    updateEvent,
    deleteEvent,
    saveDraft,
    updateProfile,
    updatePreferences,
    confirmBooking,
    toggleSavedEvent,
  }
  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}

export function useAppData() {
  const value = useContext(AppDataContext)
  if (!value) throw new Error('useAppData must be used inside AppDataProvider')
  return value
}
