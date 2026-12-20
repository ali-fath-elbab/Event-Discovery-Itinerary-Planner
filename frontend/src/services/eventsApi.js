import { normalizeEvent, publicSeedEvents } from '../data/eventCatalog.js'

const API_BASE = '/api/events'
const EVENTS_KEY = 'entradaEvents'
const DELETED_EVENTS_KEY = 'entradaDeletedEventIds'
const SAVED_KEY = 'entradaSavedEvents'
const ATTENDING_KEY = 'entradaAttendingEvents'

function pause(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeStorage(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value))
}

function canUseFallback(error) {
  return error.name !== 'AbortError' && (error.status === 404 || !error.status)
}

function fallbackCatalog() {
  const stored = readStorage(EVENTS_KEY, []).filter(
    (event) => event.status !== 'draft',
  )
  const deleted = readStorage(DELETED_EVENTS_KEY, []).map(String)
  const byId = new Map()
  for (const event of publicSeedEvents) byId.set(String(event.id), event)
  for (const event of stored) byId.set(String(event.id), event)
  return [...byId.values()].filter(
    (event) => !deleted.includes(String(event.id)),
  )
}

function persistEvent(record) {
  const current = readStorage(EVENTS_KEY, [])
  const next = [
    ...current.filter((item) => String(item.id) !== String(record.id)),
    { ...record, status: record.status || 'published' },
  ]
  writeStorage(EVENTS_KEY, next)
}

function persistDeletedId(id) {
  const next = [
    ...new Set([...readStorage(DELETED_EVENTS_KEY, []).map(String), String(id)]),
  ]
  writeStorage(DELETED_EVENTS_KEY, next)
  return next
}

async function request(path, options = {}) {
  if (import.meta.env.MODE === 'github-pages') {
    const error = new Error('Using local storage fallback')
    error.status = 404
    throw error
  }
  const { signal, body, ...init } = options
  const method = init.method || 'GET'
  const url = `${API_BASE}${path}`
  const payload = body ? JSON.parse(body) : undefined

  console.info(`[eventsApi] ${method} ${url} request`, payload)

  let response
  try {
    response = await fetch(url, {
      ...init,
      signal,
      headers: {
        'Content-Type': 'application/json',
        ...(init.headers || {}),
      },
      ...(body === undefined ? {} : { body }),
    })
  } catch (error) {
    console.error(`[eventsApi] ${method} ${url} network error`, error)
    throw error
  }

  if (!response.ok) {
    let message = `Request failed (HTTP ${response.status})`
    try {
      const errorPayload = await response.json()
      if (errorPayload?.message) message = errorPayload.message
    } catch { }
    console.error(`[eventsApi] ${method} ${url} failed`, {
      status: response.status,
      message,
    })
    const error = new Error(message)
    error.status = response.status
    throw error
  }

  const data = await response.json()
  console.info(`[eventsApi] ${method} ${url} success`, {
    status: response.status,
    data,
  })
  return data
}



export async function fetchEvents({ signal } = {}) {
  try {
    const data = await request('', { signal })
    if (!Array.isArray(data)) {
      throw new Error('Unexpected events payload received from server.')
    }
    return data.map((event) => normalizeEvent(event))
  } catch (error) {
    if (error.name === 'AbortError') throw error
    if (canUseFallback(error)) {
      console.warn('[eventsApi] GET /api/events fallback', error.message)
      return fallbackCatalog().map((event) => normalizeEvent(event))
    }
    throw new Error(error.message || 'Failed to fetch events.')
  }
}

export async function fetchEventById(id, { signal } = {}) {
  try {
    const data = await request(`/${encodeURIComponent(String(id))}`, { signal })
    return data ? normalizeEvent(data) : null
  } catch (error) {
    if (error.name === 'AbortError') throw error
    if (canUseFallback(error)) {
      console.warn('[eventsApi] GET /api/events/:id fallback', error.message)
      const match = fallbackCatalog().find(
        (item) => String(item.id) === String(id),
      )
      return match ? normalizeEvent(match) : null
    }
    throw new Error(error.message || 'Failed to load event details.')
  }
}

export async function createEventApi(record) {
  const payload = {
    ...record,
    id: String(record.id || `event-${Date.now()}`),
    status: record.status || 'published',
  }
  let result
  try {
    result = normalizeEvent(
      await request('', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    )
  } catch (error) {
    if (error.name === 'AbortError') throw error
    if (!canUseFallback(error)) {
      throw new Error(error.message || 'Failed to create event.')
    }
    console.warn('[eventsApi] POST /api/events fallback', error.message)
    result = normalizeEvent(payload)
  }
  persistEvent(result)
  console.info('[eventsApi] POST /api/events persisted', result.id)
  return result
}

export async function updateEventApi(id, record) {
  const payload = {
    ...record,
    id: String(id),
    status: record.status || 'published',
  }
  let result
  try {
    result = normalizeEvent(
      await request(`/${encodeURIComponent(String(id))}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      }),
    )
  } catch (error) {
    if (error.name === 'AbortError') throw error
    if (!canUseFallback(error)) {
      throw new Error(error.message || 'Failed to update event.')
    }
    console.warn('[eventsApi] PATCH /api/events/:id fallback', error.message)
    result = normalizeEvent(payload)
  }
  persistEvent(result)
  console.info('[eventsApi] PATCH /api/events/:id persisted', result.id)
  return result
}

export async function deleteEventApi(id) {
  try {
    await request(`/${encodeURIComponent(String(id))}`, { method: 'DELETE' })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    if (!canUseFallback(error)) {
      throw new Error(error.message || 'Failed to delete event.')
    }
    console.warn('[eventsApi] DELETE /api/events/:id fallback', error.message)
  }
  const current = readStorage(EVENTS_KEY, []).filter(
    (item) => String(item.id) !== String(id),
  )
  writeStorage(EVENTS_KEY, current)
  const deletedIds = persistDeletedId(id)
  console.info('[eventsApi] DELETE /api/events/:id persisted', String(id))
  return deletedIds
}

export async function toggleSavedEventApi(userId, event, currentSaved) {
  await pause(100)
  const exists = currentSaved.some(
    (item) => item.userId === userId && String(item.eventId) === String(event.id),
  )
  const next = exists
    ? currentSaved.filter(
      (item) =>
        !(item.userId === userId && String(item.eventId) === String(event.id)),
    )
    : [...currentSaved, { userId, eventId: event.id, event }]
  writeStorage(SAVED_KEY, next)
  return { saved: !exists, items: next }
}

export async function toggleAttendingEventApi(userId, event, currentAttending) {
  await pause(100)
  const exists = currentAttending.some(
    (item) => item.userId === userId && String(item.eventId) === String(event.id),
  )
  const next = exists
    ? currentAttending.filter(
      (item) =>
        !(item.userId === userId && String(item.eventId) === String(event.id)),
    )
    : [...currentAttending, { userId, eventId: event.id, event }]
  writeStorage(ATTENDING_KEY, next)
  return { attending: !exists, items: next }
}
