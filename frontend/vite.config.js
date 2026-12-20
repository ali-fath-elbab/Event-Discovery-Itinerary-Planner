import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { publicSeedEvents } from './src/data/eventCatalog.js'

function mockEventsApi() {
  let records = []

  function loadRecords() {
    if (records.length) return
    records = publicSeedEvents.map((event) => ({
      ...event,
      status: 'published',
    }))
  }

  function send(res, status, payload) {
    setTimeout(() => {
      res.statusCode = status
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(payload))
    }, 120)
  }

  function readBody(req) {
    return new Promise((resolve, reject) => {
      let text = ''
      req.on('data', (chunk) => {
        text += chunk
        if (text.length > 1000000) reject(new Error('Payload too large'))
      })
      req.on('end', () => {
        try {
          resolve(text ? JSON.parse(text) : {})
        } catch {
          reject(new Error('Invalid JSON payload'))
        }
      })
      req.on('error', reject)
    })
  }

  async function middleware(req, res, next) {
    if (!req.url?.startsWith('/api/events')) {
      next()
      return
    }

    try {
      loadRecords()
      const parts = new URL(req.url, 'http://localhost').pathname
        .split('/')
        .filter(Boolean)
      const id = parts[2]
      const method = req.method

      if (method === 'GET' && !id) {
        send(res, 200, records)
        return
      }

      if (method === 'GET' && id) {
        const found = records.find((item) => String(item.id) === String(id))
        send(res, found ? 200 : 404, found || { message: 'Event not found' })
        return
      }

      if (method === 'POST') {
        const body = await readBody(req)
        const record = {
          ...body,
          id: String(body.id || `event-${Date.now()}`),
          status: body.status || 'published',
        }
        records = [
          ...records.filter((item) => String(item.id) !== String(record.id)),
          record,
        ]
        send(res, 201, record)
        return
      }

      if ((method === 'PUT' || method === 'PATCH') && id) {
        const body = await readBody(req)
        const index = records.findIndex((item) => String(item.id) === String(id))
        if (index === -1) {
          send(res, 404, { message: 'Event not found' })
          return
        }
        const updated =
          method === 'PUT'
            ? { ...body, id: String(id) }
            : { ...records[index], ...body, id: String(id) }
        records[index] = updated
        send(res, 200, updated)
        return
      }

      if (method === 'DELETE' && id) {
        records = records.filter((item) => String(item.id) !== String(id))
        send(res, 200, { id: String(id) })
        return
      }

      send(res, 405, { message: 'Method not allowed' })
    } catch (error) {
      send(res, 500, { message: error.message || 'Mock API error' })
    }
  }

  return {
    name: 'entrada-mock-events-api',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

export default defineConfig(({ mode }) => ({
  base: mode === 'github-pages'
    ? '/Event-Discovery-Itinerary-Planner/'
    : '/',
  plugins: [mockEventsApi(), react(), tailwindcss()],
}))
