import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import {
  CATEGORY_OPTIONS,
  DATE_OPTIONS,
  GENRES,
  PRICE_OPTIONS,
  SORT_OPTIONS,
  VENUE_OPTIONS,
} from '../data/events.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useDebounce } from '../hooks/useDebounce.js'
import Footer from '../components/Footer.jsx'
import EventCard from '../components/EventCard.jsx'
import EventCardSkeleton from '../components/EventCardSkeleton.jsx'
import FilterSelect from '../components/FilterSelect.jsx'
import SearchInput from '../components/SearchInput.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'
import Pagination from '../components/Pagination.jsx'
import GenreCard from '../components/GenreCard.jsx'
import { MaterialIcon } from '../components/Icon.jsx'
import { useAppData } from '../context/AppDataContext.jsx'

const PAGE_SIZE = 12
const SKELETON_COUNT = 8

function matchesPrice(event, filter) {
  if (filter === 'any') return true
  if (filter === 'under-500') return event.price < 500
  if (filter === '500-1000') return event.price >= 500 && event.price <= 1000
  return event.price >= 1000
}

export default function AllEventsPage() {
  const {
    seedEvents,
    publishedEvents,
    eventsLoading,
    eventsError,
    reloadEvents,
    activeUser,
    savedEvents,
    toggleSavedEvent,
    showToast,
  } = useAppData()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const queryParam = searchParams.get('q') ?? ''
  const dateFilter = searchParams.get('date') ?? 'all'
  const categoryFilter = searchParams.get('category') ?? 'all'
  const venueFilter = searchParams.get('venue') ?? 'all'
  const priceFilter = searchParams.get('price') ?? 'any'
  const [savedSort, setSavedSort] = useLocalStorage(
    'entrada-event-sort-v2',
    'default',
  )
  const sortBy = searchParams.get('sort') ?? savedSort
  const [viewMode, setViewMode] = useLocalStorage('entrada-event-view', 'grid')
  const parsedPage = Number(searchParams.get('page'))
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1

  const [searchInput, setSearchInput] = useState(queryParam)
  const debouncedSearch = useDebounce(searchInput, 250)
  const prevDebouncedRef = useRef(debouncedSearch)

  useEffect(() => {
    setSearchInput(queryParam)
  }, [queryParam])

  const updateParams = useCallback(
    (updates, resetPage = true) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          for (const [key, value] of Object.entries(updates)) {
            const isDefault =
              value === '' ||
              value === 'all' ||
              value === 'any' ||
              value === 'default' ||
              (key === 'page' && Number(value) <= 1)
            if (isDefault || value == null) next.delete(key)
            else next.set(key, String(value))
          }
          if (resetPage && !('page' in updates)) {
            next.delete('page')
          }
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  useEffect(() => {
    if (prevDebouncedRef.current !== debouncedSearch) {
      prevDebouncedRef.current = debouncedSearch
      if (debouncedSearch !== queryParam) {
        updateParams({ q: debouncedSearch })
      }
    }
  }, [debouncedSearch, queryParam, updateParams])

  const savedEventIds = useMemo(
    () => new Set(savedEvents.map((item) => String(item.eventId))),
    [savedEvents],
  )

  const catalogEvents = useMemo(() => {
    const publishedById = new Map(
      publishedEvents.map((event) => [String(event.id), event]),
    )
    const seedIds = new Set(seedEvents.map((event) => String(event.id)))
    const firstPage = seedEvents.map(
      (event) => publishedById.get(String(event.id)) || event,
    )
    const appended = publishedEvents.filter(
      (event) => !seedIds.has(String(event.id)),
    )
    return [...firstPage, ...appended]
  }, [publishedEvents, seedEvents])

  const effectiveSearch = searchInput === '' ? '' : debouncedSearch

  const filteredEvents = useMemo(() => {
    const term = effectiveSearch.trim().toLowerCase()
    const result = catalogEvents.filter((event) => {
      if (term && !event.searchText.includes(term)) return false
      if (dateFilter !== 'all' && !event.dateISO.startsWith(dateFilter)) return false
      if (categoryFilter !== 'all' && event.category !== categoryFilter) return false
      if (venueFilter !== 'all' && event.venueFilter !== venueFilter) return false
      return matchesPrice(event, priceFilter)
    })

    if (sortBy === 'default') return result
    if (sortBy === 'price-asc') return [...result].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...result].sort((a, b) => b.price - a.price)
    return [...result].sort((a, b) => a.dateISO.localeCompare(b.dateISO))
  }, [
    catalogEvents,
    effectiveSearch,
    dateFilter,
    categoryFilter,
    venueFilter,
    priceFilter,
    sortBy,
  ])

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageEvents = filteredEvents.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )
  const showingStart =
    filteredEvents.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const showingEnd = Math.min(currentPage * PAGE_SIZE, filteredEvents.length)

  const resetFilters = useCallback(() => {
    setSearchInput('')
    updateParams({
      q: '',
      date: 'all',
      category: 'all',
      venue: 'all',
      price: 'any',
      page: 1,
    })
  }, [updateParams])

  const handleGenreSelect = useCallback(
    (filter) => {
      setSearchInput('')
      updateParams({
        q: '',
        date: 'all',
        category: filter.category ?? 'all',
        venue: filter.venue ?? 'all',
        price: 'any',
        page: 1,
      })
      document
        .getElementById('events-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [updateParams],
  )

  const handleToggleSave = useCallback(
    async (event) => {
      if (!activeUser) {
        showToast('Please sign in to save events to your itinerary.', 'info')
        navigate('/login', { state: { from: location } })
        return
      }
      try {
        const saved = await toggleSavedEvent(event)
        showToast(
          saved
            ? `Saved "${event.title}" to your itinerary.`
            : `Removed "${event.title}" from your itinerary.`,
          'success',
        )
      } catch (error) {
        showToast(error.message || 'Could not update saved events.', 'error')
      }
    },
    [activeUser, location, navigate, showToast, toggleSavedEvent],
  )

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-amber-400 focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <main id="main-content">
        <h1 className="sr-only">All live events in Cairo &amp; Giza</h1>

        <section
          aria-labelledby="filters-heading"
          className="border-b border-slate-200 bg-white"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                <li>
                  <Link
                    to="/"
                    className="flex items-center gap-1 hover:text-slate-900"
                  >
                    <MaterialIcon name="home" className="text-base" />
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-slate-400">
                  /
                </li>
                <li>
                  <span aria-current="page" className="font-semibold text-slate-900">
                    All Tickets on Sale
                  </span>
                </li>
              </ol>
            </nav>

            <h2 id="filters-heading" className="sr-only">
              Search and filter events
            </h2>

            <div className="mt-4 rounded-2xl bg-slate-100 p-4 sm:p-5">
              <SearchInput value={searchInput} onChange={setSearchInput} />

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <FilterSelect
                  id="filter-date"
                  label="Filter by date"
                  icon="calendar_today"
                  value={dateFilter}
                  onChange={(value) => updateParams({ date: value })}
                  options={DATE_OPTIONS}
                />
                <FilterSelect
                  id="filter-category"
                  label="Filter by category"
                  icon="category"
                  value={categoryFilter}
                  onChange={(value) => updateParams({ category: value })}
                  options={CATEGORY_OPTIONS}
                />
                <FilterSelect
                  id="filter-venue"
                  label="Filter by venue"
                  icon="location_on"
                  value={venueFilter}
                  onChange={(value) => updateParams({ venue: value })}
                  options={VENUE_OPTIONS}
                />
                <FilterSelect
                  id="filter-price"
                  label="Filter by price"
                  icon="payments"
                  value={priceFilter}
                  onChange={(value) => updateParams({ price: value })}
                  options={PRICE_OPTIONS}
                />

                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700"
                >
                  <MaterialIcon name="restart_alt" className="text-base" />
                  Clear Filters
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p
                role="status"
                aria-live="polite"
                className="flex items-center gap-2 text-base font-semibold text-slate-900"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full bg-emerald-600"
                  aria-hidden="true"
                ></span>
                {eventsLoading ? (
                  'Loading live events in Cairo & Giza…'
                ) : (
                  <>
                    Showing{' '}
                    <span className="font-extrabold">{filteredEvents.length}</span>{' '}
                    live events in Cairo &amp; Giza
                  </>
                )}
              </p>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="sort-events"
                    className="hidden text-sm text-slate-600 md:inline"
                  >
                    Sort:
                  </label>
                  <div className="relative">
                    <select
                      id="sort-events"
                      value={sortBy}
                      onChange={(event) => {
                        const value = event.target.value
                        setSavedSort(value)
                        updateParams({ sort: value })
                      }}
                      className="appearance-none rounded-full border-0 bg-white py-2 pl-4 pr-9 text-sm font-semibold text-slate-900 shadow-sm"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <MaterialIcon
                      name="expand_more"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-lg text-slate-600"
                    />
                  </div>
                </div>

                <div
                  role="group"
                  aria-label="View mode"
                  className="flex items-center rounded-full bg-slate-100 p-1"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                    className={`grid h-8 w-8 place-items-center rounded-full ${
                      viewMode === 'grid'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <MaterialIcon name="grid_view" className="text-lg" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    aria-pressed={viewMode === 'list'}
                    className={`grid h-8 w-8 place-items-center rounded-full ${
                      viewMode === 'list'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <MaterialIcon name="view_list" className="text-lg" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="events-section"
          aria-labelledby="events-heading"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-8 sm:px-6 lg:px-8"
        >
          <h2 id="events-heading" className="sr-only">
            Events on sale
          </h2>

          {eventsError && (
            <ErrorAlert
              title="Could not load live events"
              message={eventsError}
              onRetry={() => reloadEvents()}
            />
          )}

          {eventsLoading ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'
                  : 'grid grid-cols-1 gap-4'
              }
            >
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <EventCardSkeleton key={index} viewMode={viewMode} />
              ))}
            </div>
          ) : (
            <>
              <div
                id="events-grid"
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'
                    : 'grid grid-cols-1 gap-4'
                }
              >
                {pageEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    viewMode={viewMode}
                    isSaved={savedEventIds.has(String(event.id))}
                    onToggleSave={handleToggleSave}
                  />
                ))}
              </div>

              {filteredEvents.length === 0 && !eventsError && (
                <EmptyState onReset={resetFilters} />
              )}

              {filteredEvents.length > 0 && (
                <Pagination
                  page={currentPage}
                  totalPages={totalPages}
                  onPageChange={(nextPage) => updateParams({ page: nextPage }, false)}
                  start={showingStart}
                  end={showingEnd}
                  total={filteredEvents.length}
                />
              )}
            </>
          )}
        </section>

        <section
          aria-labelledby="genres-heading"
          className="mt-6 border-y border-slate-200 bg-white py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                  Browse by genre
                </p>
                <h2
                  id="genres-heading"
                  className="mt-1 text-2xl font-black text-slate-900 sm:text-3xl"
                >
                  Explore Cairo&apos;s Top Scenes
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {GENRES.map((genre) => (
                <GenreCard
                  key={genre.label}
                  genre={genre}
                  onSelect={handleGenreSelect}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
