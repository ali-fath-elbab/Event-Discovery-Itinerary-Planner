import FieldError from './FieldError'

export default function EventSchedule({
  formData,
  venues,
  fieldErrors = {},
  onChange,
}) {
  return (
    <section
      id="date-venue"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="mb-5">
        <h2 className="text-lg font-bold">2. Date, Schedule &amp; Venue</h2>

        <p className="mt-1 text-sm text-slate-500">
          Set when and where your event will take place.
        </p>
      </div>

      <fieldset className="mb-5">
        <legend className="sr-only">Event format</legend>

        <div className="flex flex-wrap gap-3">
          <label
            className={`rounded-full border px-4 py-2 text-sm ${
              formData.eventFormat === 'single'
                ? 'border-amber-300 bg-amber-50 font-semibold'
                : 'border-slate-200'
            }`}
          >
            <input
              type="radio"
              name="eventFormat"
              value="single"
              checked={formData.eventFormat === 'single'}
              onChange={onChange}
            />{' '}
            Single Day
          </label>

          <label
            className={`rounded-full border px-4 py-2 text-sm ${
              formData.eventFormat === 'multi'
                ? 'border-amber-300 bg-amber-50 font-semibold'
                : 'border-slate-200'
            }`}
          >
            <input
              type="radio"
              name="eventFormat"
              value="multi"
              checked={formData.eventFormat === 'multi'}
              onChange={onChange}
            />{' '}
            Multi-Day Festival
          </label>
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div>
          <label htmlFor="event-date" className="mb-2 block text-sm font-semibold">
            Event Date
          </label>

          <input
            type="date"
            id="event-date"
            name="eventDate"
            value={formData.eventDate}
            onChange={onChange}
            aria-invalid={Boolean(fieldErrors.eventDate)}
            aria-describedby={fieldErrors.eventDate ? 'event-date-error' : undefined}
            className="w-full min-w-0 rounded-full bg-slate-100 px-3 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
          <FieldError id="event-date-error" message={fieldErrors.eventDate} />
        </div>

        <div>
          <label htmlFor="doors-open" className="mb-2 block text-sm font-semibold">
            Doors Open
          </label>

          <input
            type="time"
            id="doors-open"
            name="doorsOpen"
            value={formData.doorsOpen}
            onChange={onChange}
            aria-invalid={Boolean(fieldErrors.doorsOpen)}
            aria-describedby={fieldErrors.doorsOpen ? 'doors-open-error' : undefined}
            className="w-full min-w-0 rounded-full bg-slate-100 px-3 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
          <FieldError id="doors-open-error" message={fieldErrors.doorsOpen} />
        </div>

        <div>
          <label htmlFor="event-start" className="mb-2 block text-sm font-semibold">
            Start Time
          </label>

          <input
            type="time"
            id="event-start"
            name="eventStart"
            value={formData.eventStart}
            onChange={onChange}
            aria-invalid={Boolean(fieldErrors.eventStart)}
            aria-describedby={fieldErrors.eventStart ? 'event-start-error' : undefined}
            className="w-full min-w-0 rounded-full bg-slate-100 px-3 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
          <FieldError id="event-start-error" message={fieldErrors.eventStart} />
        </div>

        <div>
          <label htmlFor="event-end" className="mb-2 block text-sm font-semibold">
            End Time
          </label>

          <input
            type="time"
            id="event-end"
            name="eventEnd"
            value={formData.eventEnd}
            onChange={onChange}
            aria-invalid={Boolean(fieldErrors.eventEnd)}
            aria-describedby={fieldErrors.eventEnd ? 'event-end-error' : undefined}
            className="w-full min-w-0 rounded-full bg-slate-100 px-3 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
          <FieldError id="event-end-error" message={fieldErrors.eventEnd} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="venue" className="mb-2 block text-sm font-semibold">
          Select Cairo Venue
        </label>

        <select
          id="venue"
          name="venue"
          value={formData.venue}
          onChange={onChange}
          aria-invalid={Boolean(fieldErrors.venue)}
          aria-describedby={fieldErrors.venue ? 'venue-error' : undefined}
          className="w-full rounded-full bg-slate-100 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <option value="">Choose a venue</option>

          {venues.map((venue) => (
            <option key={venue} value={venue}>
              {venue}
            </option>
          ))}
        </select>
        <FieldError id="venue-error" message={fieldErrors.venue} />
      </div>

      <div className="mt-5 flex flex-col gap-4 rounded-2xl bg-slate-100 p-4 sm:flex-row sm:items-center">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xl">
          ⌖
        </div>

        <div className="flex-1">
          <h3 className="font-bold">
            {formData.venue || 'Cairo International Stadium'}
          </h3>

          <p className="mt-1 text-sm text-slate-500">Cairo, Egypt</p>

          <p className="mt-2 text-xs font-semibold text-green-700">
            ✓ Accessible venue
          </p>
        </div>

        <div className="flex h-24 w-full items-center justify-center rounded-xl border border-slate-200 bg-white sm:w-40">
          <span className="text-center text-sm text-slate-500">
            Venue Map
            <br />
            <span className="text-xs">Location Preview</span>
          </span>
        </div>
      </div>
    </section>
  )
}
