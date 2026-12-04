import BookingCard from './BookingCard.jsx'
import { Link } from 'react-router-dom'

export default function UpcomingBookings({
  bookings,
  onViewTicket,
  onAddToItinerary,
  onDownloadInvoice,
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
            Your Upcoming Events
          </h2>
          <p className="text-xs font-medium text-gray-400">
            Active bookings, digital QR entry passes, and venue navigation
          </p>
        </div>
        <Link
          to="/events"
          className="hidden text-xs font-bold text-slate-900 hover:text-amber-600 sm:inline"
        >
          View All Bookings ({bookings.length}) →
        </Link>
      </div>
      <div className="space-y-4">
        {bookings.map((booking) => (
          <BookingCard
            key={booking.id}
            booking={booking}
            onViewTicket={onViewTicket}
            onAddToItinerary={onAddToItinerary}
            onDownloadInvoice={onDownloadInvoice}
          />
        ))}
        {bookings.length === 0 && (
          <p className="rounded-2xl bg-white p-8 text-center text-sm text-gray-500">
            No bookings yet. Confirm a ticket from Events to see it here.
          </p>
        )}
      </div>
    </section>
  )
}
