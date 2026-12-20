import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  fetchEvents,
  createEventApi,
} from '../frontend/src/services/eventsApi.js'

const serverEvent = {
  id: 'api-101',
  eventTitle: 'Test Concert',
  category: 'concert',
  venue: 'Cairo Stadium',
  eventDate: '2026-12-25',
  eventStart: '08:00 PM',
  ticketTiers: [{ name: 'Regular', price: 300 }],
}

describe('Events API service', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    localStorage.clear()
  })

  it('fetches events and normalizes the server response', async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue([serverEvent]),
    })

    const events = await fetchEvents()

    expect(fetch).toHaveBeenCalledWith(
      '/api/events',
      expect.objectContaining({
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
        }),
      }),
    )

    expect(events).toHaveLength(1)
    expect(events[0]).toMatchObject({
      id: 'api-101',
      title: 'Test Concert',
      category: 'Concerts',
      venue: 'Cairo Stadium',
      price: 300,
      cta: 'Book Now',
    })
  })

  it('uses localStorage fallback when the network request fails', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'))

    const localEvent = {
      id: 'local-201',
      eventTitle: 'Locally Saved Event',
      category: 'comedy',
      venue: 'Alexandria Theatre',
      ticketTiers: [{ name: 'Standard', price: 200 }],
      status: 'published',
    }

    localStorage.setItem('entradaEvents', JSON.stringify([localEvent]))

    const events = await fetchEvents()

    expect(events).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: 'local-201',
          title: 'Locally Saved Event',
          venue: 'Alexandria Theatre',
        }),
      ]),
    )
  })

  it('saves a newly created event locally when the API returns 404', async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: vi.fn().mockResolvedValue({
        message: 'API endpoint not found',
      }),
    })

    const newEvent = {
      id: 'local-301',
      eventTitle: 'Offline Created Event',
      category: 'festival',
      venue: 'New Cairo',
      ticketTiers: [{ name: 'VIP', price: 500 }],
    }

    const created = await createEventApi(newEvent)

    expect(created).toMatchObject({
      id: 'local-301',
      title: 'Offline Created Event',
      status: 'published',
    })

    const storedEvents = JSON.parse(
      localStorage.getItem('entradaEvents'),
    )

    expect(storedEvents).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: 'local-301',
          status: 'published',
        }),
      ]),
    )
  })

  it('reports server errors instead of silently using the fallback', async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 503,
      json: vi.fn().mockResolvedValue({
        message: 'Service temporarily unavailable',
      }),
    })

    await expect(fetchEvents()).rejects.toThrow(
      'Service temporarily unavailable',
    )

    expect(localStorage.getItem('entradaEvents')).toBeNull()
  })
})
