import { useEffect, useMemo, useState } from 'react'
import { useAppData } from '../../context/AppDataContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import { useOptimisticAction } from '../../hooks/useOptimisticAction.js'
import { MaterialIcon } from '../Icon.jsx'

const STORAGE_KEY = 'entradaItinerarySchedule'
const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]
const HOURS = Array.from({ length: 15 }, (_, index) => 10 + index)
const SLOT_HOURS = {
  '12pm': 12,
  '2pm': 14,
  '4pm': 16,
  '6pm': 18,
  '8pm': 20,
  '10pm': 22,
  '12am': 24,
}

function parseClock(value) {
  const match = String(value || '').match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (!match) return 20 * 60
  let hour = Number(match[1]) % 12
  if (match[3].toUpperCase() === 'PM') hour += 12
  return hour * 60 + Number(match[2])
}

function formatClock(minutes) {
  const normalized = ((minutes % 1440) + 1440) % 1440
  const hour24 = Math.floor(normalized / 60)
  const mins = normalized % 60
  const suffix = hour24 >= 12 ? 'PM' : 'AM'
  const hour12 = hour24 % 12 || 12
  return `${hour12}:${String(mins).padStart(2, '0')} ${suffix}`
}

function formatHour(hour) {
  const suffix = hour >= 12 && hour < 24 ? 'PM' : 'AM'
  const hour12 = hour % 12 || 12
  return `${hour12}:00 ${suffix}`
}

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (!hours) return `${mins} min`
  if (!mins) return `${hours} ${hours === 1 ? 'hr' : 'hrs'}`
  const decimal = Math.round((mins / 60) * 10) / 10
  return `${hours}.${decimal} hrs`
}

function getDuration(event) {
  if (event.eventEnd || event.endTime) {
    const start = parseClock(event.time)
    const end = parseClock(event.eventEnd || event.endTime)
    const diff = end > start ? end - start : end + 1440 - start
    if (diff > 0 && diff <= 720) return diff
  }
  const runtime = String(event.runtime || '').match(/(\d+)\s*min/i)
  return runtime ? Number(runtime[1]) : 120
}

function getRange(event, hour) {
  const start = hour == null ? parseClock(event.time) : hour * 60
  const duration = getDuration(event)
  const end = start + duration
  return {
    start,
    end,
    label: `${formatClock(start)} - ${formatClock(end)} (${formatDuration(duration)})`,
  }
}

function toISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getWeekStart(dates) {
  const valid = dates
    .filter(Boolean)
    .map((value) => new Date(`${value}T00:00:00`))
    .filter((date) => !Number.isNaN(date.getTime()))
  const first = valid.length
    ? new Date(Math.min(...valid.map((date) => date.getTime())))
    : new Date()
  first.setDate(first.getDate() - first.getDay())
  first.setHours(0, 0, 0, 0)
  return first
}

function dayIndexFor(dateISO, weekStart) {
  const date = new Date(`${dateISO}T00:00:00`)
  if (Number.isNaN(date.getTime())) return -1
  const diff = Math.round((date.getTime() - weekStart.getTime()) / 86400000)
  return diff >= 0 && diff < 7 ? diff : date.getDay()
}

function readAssignments() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
    const first = Object.values(raw)[0]
    if (first && typeof first === 'object') {
      if ('hour' in first) return raw
      if ('date' in first) {
        const next = {}
        for (const [id, value] of Object.entries(raw)) {
          next[id] = { date: value.date, hour: SLOT_HOURS[value.slotId] || 20 }
        }
        return next
      }
      const next = {}
      for (const [date, slots] of Object.entries(raw)) {
        if (slots && typeof slots === 'object') {
          for (const eventId of Object.values(slots)) {
            next[String(eventId)] = { date, hour: 20 }
          }
        }
      }
      return next
    }
    const next = {}
    for (const [eventId, date] of Object.entries(raw)) {
      next[eventId] = { date, hour: 20 }
    }
    return next
  } catch {
    return {}
  }
}

function overlaps(a, b) {
  return a.day === b.day && a.start < b.end && b.start < a.end
}

function eventById(items) {
  return new Map(items.map((item) => [String(item.id), item]))
}

function CalendarEvent({
  event,
  locked,
  conflict,
  ghost,
  range,
  pending = false,
  onRemove,
  onDragStart,
  onDragEnd,
}) {
  return (
    <div
      draggable={!locked}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className={`mb-1 cursor-grab rounded-md border-l-4 bg-white p-2 shadow-sm active:cursor-grabbing ${
        locked ? 'border-teal-500' : 'border-amber-400'
      } ${conflict ? 'border-red-500 bg-red-50' : ''} ${
        ghost ? 'border-dashed border-amber-400 bg-amber-50' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-1">
        <p className="line-clamp-2 text-[11px] font-bold leading-tight text-slate-900">
          {event.title}
        </p>
        {locked ? (
          <MaterialIcon name="lock" className="shrink-0 text-xs text-teal-700" />
        ) : (
          <button
            type="button"
            onClick={onRemove}
            disabled={pending}
            aria-label={`Remove ${event.title} from schedule`}
            className="shrink-0 rounded-full p-0.5 text-slate-400 hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
          >
            <MaterialIcon name="close" className="text-xs" />
          </button>
        )}
      </div>
      <p className="mt-0.5 text-[10px] text-slate-600">{range.label}</p>
      {conflict && (
        <p className="mt-1 text-[10px] font-bold leading-tight text-red-700">
          Conflict: Overlaps with {conflict.source === 'booked' ? 'Booked Event' : conflict.title}
        </p>
      )}
    </div>
  )
}

function SavedEventCard({ event, onDragStart, onDragEnd }) {
  const range = getRange(event)
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className="cursor-grab rounded-xl border border-slate-200 border-l-4 border-l-amber-400 bg-white p-3 shadow-sm active:cursor-grabbing"
    >
      <div className="flex items-start gap-3">
        <img src={event.image} alt="" className="h-12 w-14 shrink-0 rounded-lg object-cover" />
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-xs font-bold leading-snug text-slate-900">
            {event.title}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-600">
            {formatClock(range.start)} · {event.category}
          </p>
        </div>
        <MaterialIcon name="drag_indicator" className="text-base text-slate-400" />
      </div>
    </div>
  )
}

export default function ItineraryPlanner() {
  const { savedEvents, bookings, attendingEvents, events, showToast } = useAppData()
  const { theme } = useTheme()
  const [assignments, setAssignments] = useState(readAssignments)
  const [draggedId, setDraggedId] = useState('')
  const [hoverKey, setHoverKey] = useState('')
  const [simulateError, setSimulateError] = useState(false)

  const savedItems = useMemo(
    () => savedEvents.map((item) => item.event || item).filter(Boolean),
    [savedEvents],
  )

  const savedMap = useMemo(() => eventById(savedItems), [savedItems])

  const bookedItems = useMemo(() => {
    const seen = new Set()
    const candidates = [
      ...bookings.map((booking) => {
        const id = booking.eventId ?? booking.event?.id
        return events.find((event) => String(event.id) === String(id)) || booking.event
      }),
      ...attendingEvents.map((item) => item.event || item),
    ]
    return candidates.filter((event) => {
      if (!event || !event.dateISO) return false
      const key = String(event.id)
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  }, [bookings, attendingEvents, events])

  const weekStart = useMemo(
    () =>
      getWeekStart([
        ...savedItems.map((event) => event.dateISO),
        ...bookedItems.map((event) => event.dateISO),
      ]),
    [savedItems, bookedItems],
  )

  const bookedEntries = useMemo(
    () =>
      bookedItems.map((event) => {
        const start = parseClock(event.time)
        return {
          id: String(event.id),
          event,
          day: dayIndexFor(event.dateISO, weekStart),
          start,
          end: start + getDuration(event),
        }
      }),
    [bookedItems, weekStart],
  )

  const savedEntries = useMemo(
    () =>
      Object.entries(assignments)
        .map(([id, value]) => {
          const event = savedMap.get(String(id))
          if (!event) return null
          const start = Number(value.hour) * 60
          return {
            id: String(id),
            event,
            day: dayIndexFor(value.date, weekStart),
            start,
            end: start + getDuration(event),
          }
        })
        .filter(Boolean),
    [assignments, savedMap, weekStart],
  )

  const optimistic = useOptimisticAction({
    apply: setAssignments,
    rollback: setAssignments,
    onError: (error) =>
      showToast(error.message || 'Itinerary update failed and was reverted.', 'error'),
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments))
    } catch {}
  }, [assignments])

  const conflictById = useMemo(() => {
    const result = {}
    for (const entry of savedEntries) {
      const booked = bookedEntries.find((item) => overlaps(entry, item))
      if (booked) {
        result[entry.id] = { title: booked.event.title, time: formatClock(booked.start), source: 'booked' }
        continue
      }
      const other = savedEntries.find(
        (item) => item.id !== entry.id && overlaps(entry, item),
      )
      if (other) {
        result[entry.id] = { title: other.event.title, time: formatClock(other.start), source: 'saved' }
      }
    }
    return result
  }, [savedEntries, bookedEntries])

  const unscheduled = savedItems.filter((event) => !assignments[String(event.id)])

  function findConflict(entry) {
    const booked = bookedEntries.find((item) => overlaps(entry, item))
    if (booked) {
      return { title: booked.event.title, time: formatClock(booked.start), source: 'booked' }
    }
    const other = savedEntries.find(
      (item) => item.id !== entry.id && overlaps(entry, item),
    )
    return other
      ? { title: other.event.title, time: formatClock(other.start), source: 'saved' }
      : null
  }

  function assignEvent(event, day, hour) {
    const eventKey = String(event.id)
    const date = toISODate(new Date(weekStart.getTime() + day * 86400000))
    const current = assignments
    const candidate = { ...current, [eventKey]: { date, hour } }
    const start = hour * 60
    const entry = {
      id: eventKey,
      event,
      day,
      start,
      end: start + getDuration(event),
    }
    const conflict = findConflict(entry)

    optimistic.run(
      async () => {
        if (simulateError) {
          throw new Error('Simulated API error — assignment was rolled back.')
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(candidate))
        if (conflict) {
          showToast(
            `Schedule conflict: “${event.title}” overlaps with “${conflict.title}” at ${conflict.time}.`,
            'error',
          )
          return
        }
        showToast(`Scheduled “${event.title}” at ${formatClock(start)}.`, 'success')
      },
      candidate,
      current,
    )
  }

  function removeFromSchedule(event) {
    const eventKey = String(event.id)
    if (!assignments[eventKey]) return
    const current = assignments
    const candidate = { ...current }
    delete candidate[eventKey]

    optimistic.run(
      async () => {
        if (simulateError) {
          throw new Error('Simulated API error — removal was rolled back.')
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(candidate))
        showToast(`Removed “${event.title}” from the schedule.`, 'success')
      },
      candidate,
      current,
    )
  }

  function quickAdd() {
    const event = unscheduled[0]
    if (!event) {
      showToast('All saved events are already scheduled.', 'info')
      return
    }
    const day = Math.max(0, dayIndexFor(event.dateISO, weekStart))
    const hour = Math.floor(parseClock(event.time) / 60)
    assignEvent(event, day, hour)
  }

  function handleDrop(dropEvent, day, hour) {
    dropEvent.preventDefault()
    const event = savedMap.get(String(dropEvent.dataTransfer.getData('text/event-id')))
    if (event) assignEvent(event, day, hour)
    setDraggedId('')
    setHoverKey('')
  }

  function handleDropInSaved(dropEvent) {
    dropEvent.preventDefault()
    const event = savedMap.get(String(dropEvent.dataTransfer.getData('text/event-id')))
    if (event) removeFromSchedule(event)
    setDraggedId('')
    setHoverKey('')
  }

  return (
    <section
      id="itinerary-planner"
      data-theme={theme}
      aria-labelledby="itinerary-planner-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2
            id="itinerary-planner-heading"
            className="text-2xl font-black tracking-tight text-slate-950"
          >
            My Itinerary &amp; Weekly Schedule
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
            Booked events are locked. Drag and drop saved itinerary events to check
            for weekly time conflicts.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Optimistic Sync: Active
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              role="switch"
              aria-checked={simulateError}
              aria-label="Simulate API error for rollback testing"
              onClick={() => setSimulateError((value) => !value)}
              className={`relative h-6 w-11 rounded-full transition ${
                simulateError ? 'bg-red-500' : 'bg-slate-300'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
                  simulateError ? 'left-5.5' : 'left-0.5'
                }`}
              />
            </button>
            <span className="text-xs font-medium text-slate-600">
              Simulate API Error (Rollback Testing)
            </span>
          </div>
          <button
            type="button"
            onClick={quickAdd}
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
          >
            <MaterialIcon name="add" className="text-base" />
            Add Event to Itinerary
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div
          onDragOver={(dragEvent) => {
            dragEvent.preventDefault()
            setHoverKey('saved')
          }}
          onDragLeave={() => setHoverKey('')}
          onDrop={handleDropInSaved}
          className={`rounded-2xl border bg-slate-50 p-4 transition ${
            hoverKey === 'saved' ? 'border-amber-400 bg-amber-50' : 'border-slate-200'
          }`}
        >
          <h3 className="text-sm font-bold text-slate-900">Saved Events (Draggable)</h3>
          <p className="mt-0.5 text-xs text-slate-500">Drag items onto the calendar</p>
          <div className="mt-4 max-h-[660px] space-y-3 overflow-y-auto pr-1">
            {unscheduled.length === 0 ? (
              <p className="rounded-xl bg-white p-5 text-center text-xs text-slate-500">
                All saved events are scheduled.
              </p>
            ) : (
              unscheduled.map((event) => (
                <SavedEventCard
                  key={event.id}
                  event={event}
                  onDragStart={(dragEvent) => {
                    dragEvent.dataTransfer.setData('text/event-id', String(event.id))
                    dragEvent.dataTransfer.effectAllowed = 'move'
                    setDraggedId(String(event.id))
                  }}
                  onDragEnd={() => setDraggedId('')}
                />
              ))
            )}
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <div className="min-w-[980px]">
            <div className="grid grid-cols-[84px_repeat(7,minmax(120px,1fr))] border-b border-slate-200 bg-white">
              <div />
              {DAYS.map((day) => (
                <div
                  key={day}
                  className="border-l border-slate-200 px-3 py-3 text-center text-xs font-bold text-slate-700"
                >
                  {day}
                </div>
              ))}
            </div>

            {HOURS.map((hour) => (
              <div
                key={hour}
                className="grid min-h-14 grid-cols-[84px_repeat(7,minmax(120px,1fr))] border-b border-slate-200 bg-white last:border-b-0"
              >
                <div className="px-2 py-2 text-[11px] font-semibold text-slate-500">
                  {formatHour(hour)}
                </div>
                {DAYS.map((day, dayNumber) => {
                  const cellKey = `${dayNumber}-${hour}`
                  const bookedHere = bookedEntries.filter(
                    (entry) => entry.day === dayNumber && Math.floor(entry.start / 60) === hour,
                  )
                  const savedHere = savedEntries.filter(
                    (entry) => entry.day === dayNumber && entry.start === hour * 60,
                  )
                  return (
                    <div
                      key={cellKey}
                      onDragOver={(dragEvent) => {
                        dragEvent.preventDefault()
                        setHoverKey(cellKey)
                      }}
                      onDragLeave={() => setHoverKey('')}
                      onDrop={(dropEvent) => handleDrop(dropEvent, dayNumber, hour)}
                      className={`border-l border-slate-200 p-1 transition ${
                        hoverKey === cellKey ? 'bg-amber-50' : ''
                      }`}
                    >
                      {bookedHere.map((entry) => (
                        <CalendarEvent
                          key={entry.id}
                          event={entry.event}
                          locked
                          range={getRange(entry.event, Math.floor(entry.start / 60))}
                        />
                      ))}
                      {savedHere.map((entry) => (
                        <CalendarEvent
                          key={entry.id}
                          event={entry.event}
                          range={getRange(entry.event, hour)}
                          conflict={conflictById[entry.id]}
                          pending={optimistic.pending}
                          onRemove={() => removeFromSchedule(entry.event)}
                          onDragStart={(dragEvent) => {
                            dragEvent.dataTransfer.setData('text/event-id', entry.id)
                            dragEvent.dataTransfer.effectAllowed = 'move'
                            setDraggedId(entry.id)
                          }}
                          onDragEnd={() => {
                            setDraggedId('')
                            setHoverKey('')
                          }}
                        />
                      ))}
                      {hoverKey === cellKey && draggedId && (
                        <div className="rounded-md border-2 border-dashed border-amber-400 bg-amber-50 p-2 text-[10px] font-bold text-amber-700">
                          Dropping here...
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-teal-500" /> Booked (Locked)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Saved Itinerary (Draggable)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Time Conflict
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span>
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans">/</kbd> Search
          </span>
          <span>
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans">T</kbd> Theme
          </span>
          <span>
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans">I</kbd> Itinerary
          </span>
          <span>
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans">E</kbd> Events
          </span>
          <span>
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans">H</kbd> Home
          </span>
          <span>
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans">D</kbd> Dashboard
          </span>
          <span>
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans">?</kbd> Help
          </span>
        </div>
      </div>
    </section>
  )
}
