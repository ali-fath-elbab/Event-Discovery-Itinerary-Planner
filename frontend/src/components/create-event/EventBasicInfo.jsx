import FieldError from './FieldError'

export default function EventBasicInfo({
  formData,
  categories,
  fieldErrors = {},
  onChange,
  onLanguageChange,
}) {
  return (
    <section
      id="basic-information"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">1. Basic Information</h2>

          <p className="mt-1 text-sm text-slate-500">
            Describe your event so attendees can discover it.
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">
          Required
        </span>
      </div>

      <div className="space-y-5">
        <div>
          <label htmlFor="event-title" className="mb-2 block text-sm font-semibold">
            Event Title
          </label>

          <input
            type="text"
            id="event-title"
            name="eventTitle"
            value={formData.eventTitle}
            onChange={onChange}
            placeholder="Enter your event title"
            maxLength={100}
            aria-invalid={Boolean(fieldErrors.eventTitle)}
            aria-describedby={fieldErrors.eventTitle ? 'event-title-error' : undefined}
            className="w-full rounded-full bg-slate-100 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
          <FieldError id="event-title-error" message={fieldErrors.eventTitle} />
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">
            Category / Short Teaser
          </legend>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <label
                key={category.value}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs ${
                  formData.category === category.value
                    ? 'bg-slate-900 font-semibold text-white'
                    : 'bg-slate-100 hover:bg-slate-200'
                }`}
              >
                <input
                  type="radio"
                  name="category"
                  value={category.value}
                  checked={formData.category === category.value}
                  onChange={onChange}
                  className="sr-only"
                />

                {category.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="tagline" className="mb-2 block text-sm font-semibold">
            Tagline
          </label>

          <input
            type="text"
            id="tagline"
            name="tagline"
            value={formData.tagline}
            onChange={onChange}
            placeholder="A short, memorable event tagline"
            maxLength={150}
            className="w-full rounded-full bg-slate-100 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
        </div>

        <div>
          <label htmlFor="description" className="mb-2 block text-sm font-semibold">
            Full Event Description
          </label>

          <textarea
            id="description"
            name="description"
            rows="5"
            maxLength={2000}
            value={formData.description}
            onChange={onChange}
            placeholder="Describe your event, performers, activities, and what attendees can expect."
            aria-invalid={Boolean(fieldErrors.description)}
            aria-describedby={fieldErrors.description ? 'description-error' : undefined}
            className="w-full resize-y rounded-xl bg-slate-100 px-4 py-3 text-sm leading-6 outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          />
          <FieldError id="description-error" message={fieldErrors.description} />

          <p className="mt-2 text-xs text-slate-500">
            Describe the event clearly so attendees know what to expect.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Event Language</legend>

            <div className="flex flex-wrap gap-4">
              {['arabic', 'english', 'french'].map((language) => (
                <label key={language} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="languages"
                    value={language}
                    checked={formData.languages.includes(language)}
                    onChange={onLanguageChange}
                    className="accent-amber-500"
                  />

                  {language.charAt(0).toUpperCase() + language.slice(1)}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="age-restriction"
              className="mb-2 block text-sm font-semibold"
            >
              Age Restriction
            </label>

            <select
              id="age-restriction"
              name="ageRestriction"
              value={formData.ageRestriction}
              onChange={onChange}
              className="w-full rounded-full bg-slate-100 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <option>All Ages</option>
              <option>16+ Only (Valid ID required)</option>
              <option>18+ Only (Valid ID required)</option>
              <option>21+ Only (Valid ID required)</option>
            </select>
          </div>
        </div>
      </div>
    </section>
  )
}
