import { useEffect, useRef } from 'react'

export default function TicketModal({ booking, onClose }) {
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!booking) return undefined

    previousFocusRef.current = document.activeElement
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus?.()
    }
  }, [booking, onClose])

  if (!booking) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-modal-title"
    >
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
              ENTRADA E-TICKET
            </p>
            <h2
              id="ticket-modal-title"
              className="mt-1 text-xl font-black text-slate-950"
            >
              {booking.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="text-xl text-gray-400 hover:text-slate-950"
            aria-label="Close ticket"
          >
            ×
          </button>
        </div>
        <div className="my-6 flex justify-center">
          <div className="grid h-44 w-44 grid-cols-8 gap-1 rounded-xl bg-white p-3 shadow-inner ring-1 ring-gray-200">
            {Array.from({ length: 64 }, (_, index) => (
              <span
                key={index}
                className={
                  (index * 17 + index * index) % 7 < 3 ? 'bg-slate-950' : 'bg-white'
                }
              />
            ))}
          </div>
        </div>
        <div className="space-y-2 rounded-2xl bg-gray-50 p-4 text-sm">
          <p>
            <span className="text-gray-500">Booking ID:</span>{' '}
            <strong>{booking.id}</strong>
          </p>
          <p>
            <span className="text-gray-500">Date:</span>{' '}
            <strong>
              {booking.date} · {booking.time}
            </strong>
          </p>
          <p>
            <span className="text-gray-500">Venue:</span>{' '}
            <strong>{booking.venue}</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-full bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-500"
        >
          Close Ticket
        </button>
      </div>
    </div>
  )
}
