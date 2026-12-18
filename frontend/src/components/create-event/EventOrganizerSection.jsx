import FieldError from './FieldError'

export default function EventOrganizerSection({
  formData,
  fieldErrors = {},
  onChange,
}) {
  return (
    <section
      id="payout-legal"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <h2 className="text-lg font-bold">5. Payout &amp; Legal</h2>

      <p className="mt-1 text-sm text-slate-500">
        Add the organizer details required for event review.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="organizer-name"
            className="mb-2 block text-sm font-semibold"
          >
            Organizer Name
          </label>

          <input
            type="text"
            id="organizer-name"
            name="organizerName"
            value={formData.organizerName}
            onChange={onChange}
            aria-invalid={Boolean(fieldErrors.organizerName)}
            aria-describedby={
              fieldErrors.organizerName ? 'organizer-name-error' : undefined
            }
            className="w-full rounded-full bg-slate-100 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
          <FieldError
            id="organizer-name-error"
            message={fieldErrors.organizerName}
          />
        </div>

        <div>
          <label
            htmlFor="organizer-email"
            className="mb-2 block text-sm font-semibold"
          >
            Contact Email
          </label>

          <input
            type="email"
            id="organizer-email"
            name="organizerEmail"
            value={formData.organizerEmail}
            onChange={onChange}
            aria-invalid={Boolean(fieldErrors.organizerEmail)}
            aria-describedby={
              fieldErrors.organizerEmail ? 'organizer-email-error' : undefined
            }
            className="w-full rounded-full bg-slate-100 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
          <FieldError
            id="organizer-email-error"
            message={fieldErrors.organizerEmail}
          />
        </div>
      </div>

      <label
        htmlFor="legal-confirmation"
        className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600"
      >
        <input
          type="checkbox"
          id="legal-confirmation"
          name="legalConfirmation"
          checked={formData.legalConfirmation}
          onChange={onChange}
          aria-invalid={Boolean(fieldErrors.legalConfirmation)}
          aria-describedby={
            fieldErrors.legalConfirmation ? 'legal-confirmation-error' : undefined
          }
          className="mt-1 h-4 w-4 shrink-0 accent-amber-500"
        />

        <span>
          I confirm that the event details are accurate and that I have permission to
          publish the uploaded media.
        </span>
      </label>
      <FieldError
        id="legal-confirmation-error"
        message={fieldErrors.legalConfirmation}
      />
    </section>
  )
}
