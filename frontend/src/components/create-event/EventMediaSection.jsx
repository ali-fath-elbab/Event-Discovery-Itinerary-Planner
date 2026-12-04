
export default function EventMediaSection({
  heroPosterName,
  squarePosterName,
  onPosterChange
}) {
  return (
    <section
      id="artwork-media"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="mb-5">
        <h2 className="text-lg font-bold">
          4. Artwork &amp; Media Assets
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Add images to help attendees discover your event.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="hero-poster"
            className="mb-2 block text-sm font-semibold"
          >
            Landscape Hero Poster (16:9)
          </label>

          <label
            htmlFor="hero-poster"
            className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center transition-colors hover:bg-slate-100"
          >
            <span className="mb-3 text-3xl text-slate-400">↑</span>
            <span className="font-semibold">Upload Hero Poster</span>

            <span className="mt-2 text-xs text-slate-500">
              PNG, JPG or WEBP
            </span>

            <input
              type="file"
              id="hero-poster"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => onPosterChange(event, 'hero')}
              className="sr-only"
            />
          </label>

          {heroPosterName && (
            <p className="mt-2 text-xs text-green-700">
              Selected: {heroPosterName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="square-poster"
            className="mb-2 block text-sm font-semibold"
          >
            Square Discovery Poster (1:1)
          </label>

          <label
            htmlFor="square-poster"
            className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center transition-colors hover:bg-slate-100"
          >
            <span className="mb-3 text-3xl text-slate-400">↑</span>
            <span className="font-semibold">Upload Square Poster</span>

            <span className="mt-2 text-xs text-slate-500">
              PNG, JPG or WEBP
            </span>

            <input
              type="file"
              id="square-poster"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => onPosterChange(event, 'square')}
              className="sr-only"
            />
          </label>

          {squarePosterName && (
            <p className="mt-2 text-xs text-green-700">
              Selected: {squarePosterName}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl bg-slate-100 p-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-semibold">Venue Seating Layout</h3>

          <p className="mt-1 text-sm text-slate-500">
            Seating configuration can be added during a later step.
          </p>
        </div>

        <button
          type="button"
          className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-200"
        >
          Configure Map
        </button>
      </div>
    </section>
  )
}
