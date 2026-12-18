# Phase 4 Implementation Summary — All Events & Event Details

This document records all **Phase 4 (Advanced Frontend Features & Data Integration)** requirements from the SW 302 course specification and explains how each requirement was accomplished across the **All Events** page, **Event Details** page, and their related services, hooks, context, and UI components.

---

## 1. Phase 4 Requirements vs. Implementation Mapping

| Phase 4 Requirement (Course Specification) | How It Was Accomplished | Primary Files |
| --- | --- | --- |
| **API & Data Layer Integration**<br>Connect to a public or mock REST/async service layer with `fetch()`, `async/await`, `try/catch`, and simulated network latency. | Created an asynchronous service layer (`eventsApi.js`) that fetches `/data/events.json` via `fetch()` with `response.ok` checks, `AbortSignal` support, `try/catch` error handling, simulated network delay (`100ms–220ms`), and `localStorage` persistence for created/updated/deleted/saved/attending items. | `frontend/public/data/events.json`<br>`frontend/src/services/eventsApi.js` |
| **End-to-End CRUD Operations — Read**<br>Fetch and render live collections on the List/Overview page and load individual records on the Detail page via route parameters. | `AppDataContext` loads the live events catalog asynchronously via `fetchEvents()`. `EventDetailsPage` reads the `:id` route parameter via `useParams()` and loads the individual event record asynchronously via `fetchEventById(id, { signal })`. | `frontend/src/context/AppDataContext.jsx`<br>`frontend/src/pages/AllEventsPage.jsx`<br>`frontend/src/pages/EventDetailsPage.jsx` |
| **End-to-End CRUD Operations — Create & Update**<br>Submit new entries and pre-fill edit forms with existing data. | Connected `saveEvent` and `updateEvent` in `AppDataContext` to `createEventApi` and `updateEventApi`. Added an admin **Edit** link on `EventDetailsPage` pointing to `/events/:id/edit` (which pre-fills `CreateEventPage`). | `frontend/src/context/AppDataContext.jsx`<br>`frontend/src/pages/EventDetailsPage.jsx` |
| **End-to-End CRUD Operations — Delete with Confirmation**<br>Allow deleting records with a confirmation step before removing the item. | Built an accessible `ConfirmModal` component (`role="dialog"`, `aria-modal="true"`, `Escape` key and backdrop close). Admins see a **Delete** button on `EventDetailsPage` that opens `ConfirmModal`, calls `await deleteEvent(event.id)` (`deleteEventApi`), displays a toast notification, and redirects to `/events`. | `frontend/src/components/ConfirmModal.jsx`<br>`frontend/src/pages/EventDetailsPage.jsx`<br>`frontend/src/context/AppDataContext.jsx` |
| **Global State Management & Auth Integration**<br>Manage shared state and toast notifications via React Context without prop drilling; connect actions to auth state. | Extended `AppDataContext` with global `toast` state (`toast`, `showToast`, `dismissToast`), async loading/error state (`eventsLoading`, `eventsError`, `reloadEvents`), and user-scoped `savedEvents` and `attendingEvents`. Signed-out users attempting to save or mark attending are notified and redirected to `/login` with return state. | `frontend/src/context/AppDataContext.jsx`<br>`frontend/src/components/AppLayout.jsx`<br>`frontend/src/components/Toast.jsx` |
| **Event Discovery & Details Requirements**<br>URL-synchronized search/filtering, debounced search, pagination, and "Save to Itinerary" / "Mark as Attending" action buttons. | Synced search (`q`), `date`, `category`, `venue`, `price`, `sort`, and `page` with `useSearchParams()` in `AllEventsPage` using `useDebounce`. Added bookmark toggle on `EventCard` and **Save to Itinerary** / **Mark as Attending** buttons (`aria-pressed`) on `EventDetailsPage`. Fixed `Pagination` sliding page window when `totalPages > 4`. | `frontend/src/hooks/useDebounce.js`<br>`frontend/src/pages/AllEventsPage.jsx`<br>`frontend/src/components/EventCard.jsx`<br>`frontend/src/components/Pagination.jsx`<br>`frontend/src/pages/EventDetailsPage.jsx` |
| **Loading States, Error Handling & Toast Notifications**<br>Skeleton loaders during async requests, user-friendly error alerts with retry actions, empty states, and CRUD toasts. | Added `EventCardSkeleton` (grid and list variants) for `AllEventsPage`, `EventDetailsSkeleton` for `EventDetailsPage`, `ErrorAlert` with a **Try Again** retry button on both pages, and global `Toast` notifications rendered in `AppLayout`. Preserved `EmptyState` for zero-result filters. | `frontend/src/components/EventCardSkeleton.jsx`<br>`frontend/src/components/EventDetailsSkeleton.jsx`<br>`frontend/src/components/ErrorAlert.jsx`<br>`frontend/src/components/Toast.jsx` |
| **Accessibility (a11y) & Performance Polish**<br>Semantic HTML, ARIA attributes, keyboard navigation, and re-render control (`React.memo`, `useMemo`, `useCallback`). | Memoized `EventCard` with `React.memo`, used `useCallback` and `useMemo` in `AllEventsPage` and `EventDetailsPage`, added `ArrowLeft` / `ArrowRight` / `Home` / `End` keyboard navigation to the `EventDetailsPage` information `tablist`, and added `aria-pressed` / `aria-label` attributes on interactive icon buttons. | `frontend/src/components/EventCard.jsx`<br>`frontend/src/pages/AllEventsPage.jsx`<br>`frontend/src/pages/EventDetailsPage.jsx`<br>`frontend/src/components/ConfirmModal.jsx` |

---

## 2. All Files Created

1. **`frontend/public/data/events.json`**
   - Contains the 12 curated Cairo & Giza seed events served statically at `/data/events.json` so `fetch()` executes a real HTTP `GET` request.
2. **`frontend/src/services/eventsApi.js`**
   - Exports `fetchEvents`, `fetchEventById`, `createEventApi`, `updateEventApi`, `deleteEventApi`, `toggleSavedEventApi`, and `toggleAttendingEventApi`.
   - Uses `fetch()`, `async/await`, `try/catch`, HTTP status checking (`response.ok`), `AbortSignal` cleanup, simulated network delay, and `localStorage` persistence.
3. **`frontend/src/hooks/useDebounce.js`**
   - Custom hook `useDebounce(value, delay = 250)` that delays updating a value until typing pauses, preventing unnecessary filtering and URL updates on every keystroke.
4. **`frontend/src/components/Toast.jsx`**
   - Global accessible notification banner (`role="status"`, `aria-live="polite"`) supporting `success`, `error`, and `info` tones with a dismiss button.
5. **`frontend/src/components/ErrorAlert.jsx`**
   - Accessible error alert (`role="alert"`) displaying the error message and an optional **Try Again** retry button.
6. **`frontend/src/components/ConfirmModal.jsx`**
   - Accessible confirmation dialog (`role="dialog"`, `aria-modal="true"`) with automatic Cancel focus on open, `Escape` key dismissal, backdrop click dismissal, and busy/disabled state while deleting.
7. **`frontend/src/components/EventCardSkeleton.jsx`**
   - Animated `animate-pulse` placeholder matching `EventCard` in both `grid` and `list` layouts.
8. **`frontend/src/components/EventDetailsSkeleton.jsx`**
   - Animated `animate-pulse` placeholder matching the `EventDetailsPage` hero card, ticket tier cards, and summary sidebar.

---

## 3. All Files Updated

1. **`frontend/src/context/AppDataContext.jsx`**
   - Added async catalog loading on mount via `fetchEvents({ signal })`, exposing `eventsLoading`, `eventsError`, and `reloadEvents`.
   - Added `attendingEvents` state persisted per user (`entradaAttendingEvents` in `localStorage`) and cleaned up on `deleteAccount`.
   - Added global toast management (`toast`, `showToast`, `dismissToast`) with timer cleanup.
   - Updated `saveEvent`, `updateEvent`, `deleteEvent`, `toggleSavedEvent`, and added `toggleAttendingEvent` to call the async functions in `eventsApi.js`.
   - Preserved all existing Phase 3 context exports so other pages (`HomePage`, `DashboardPage`, `CreateEventPage`, `CheckoutPage`, `ProfilePage`, `LoginPage`, `RegisterPage`) continue working without changes.
2. **`frontend/src/components/AppLayout.jsx`**
   - Connected `<Toast toast={toast} onDismiss={dismissToast} />` at the shared layout level so toast notifications appear across all application routes.
3. **`frontend/src/components/EventCard.jsx`**
   - Wrapped component export with `React.memo`.
   - Added optional `isSaved` and `onToggleSave` props to render a top-right bookmark button (`aria-label`, `aria-pressed`) without altering the existing card structure.
4. **`frontend/src/components/Pagination.jsx`**
   - Updated page number calculation (`windowSize`, `startPage`) so pagination displays a sliding 4-page window when `totalPages > 4` and the user navigates beyond page 4.
5. **`frontend/src/components/TicketTierCard.jsx`**
   - Added a safe fallback (`iconTones[tier.tone] ?? iconTones.slate`) for custom/admin-created ticket tiers.
6. **`frontend/src/pages/AllEventsPage.jsx`**
   - Replaced local filter/search/page `useState` calls with URL-synchronized `useSearchParams()` state (`q`, `date`, `category`, `venue`, `price`, `sort`, `page`).
   - Added `useDebounce` for live search input with a `prevDebouncedRef` guard so clicking **Clear Filters** or navigating from the Navbar search resets/updates immediately without stale debounced values overwriting the URL.
   - Rendered `EventCardSkeleton` during `eventsLoading` and `ErrorAlert` with `reloadEvents` retry when `eventsError` is set.
   - Wired `onToggleSave` (`useCallback`) to `toggleSavedEvent` with toast feedback and `/login` redirect for unauthenticated users.
7. **`frontend/src/pages/EventDetailsPage.jsx`**
   - Added per-route async fetching (`fetchEventById(id, { signal })`) with `EventDetailsSkeleton` loading state and `ErrorAlert` retry support, while merging with `getEventById(id)` so uploaded cover images and edits reflect immediately.
   - Added **Save to Itinerary** and **Mark as Attending** action buttons (`aria-pressed`) in the hero action panel, connected to `toggleSavedEvent` and `toggleAttendingEvent` with toast notifications and `/login` redirect when signed out.
   - Added admin-only **Edit** link (`/events/${event.id}/edit`) and **Delete** button backed by `ConfirmModal` -> `deleteEvent(event.id)` -> redirect to `/events`.
   - Added `ArrowLeft`, `ArrowRight`, `Home`, and `End` keyboard navigation to the `role="tablist"` tabs and guarded missing tiers in the **Venue & Seating Plan** tab.

---

## 4. Verification Performed (Ubuntu WSL)

- Built the production bundle in Ubuntu WSL (`wsl -d Ubuntu`, Node `v24.19.0`, npm `11.17.0`):
  ```bash
  cd frontend && npm run build
  ```
- Result: `vite build` succeeded cleanly (`110 modules transformed`), and `dist/data/events.json` (`7237` bytes) was emitted alongside the production bundle.
