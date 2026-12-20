
# Bonus Features Implemented

| Bonus Track | Implementation Files | TA Testing Instructions |
|---|---|---|
| Track 1 - Performance Optimization & Code Splitting | `frontend/src/routes/AppRouter.jsx`, `frontend/src/components/EventCard.jsx`, `frontend/src/pages/AllEventsPage.jsx`, `frontend/src/pages/DashboardPage.jsx`, `frontend/src/components/dashboard/AttendanceChart.jsx`, `frontend/src/components/dashboard/CategoryChart.jsx` | Run the production build, open the application using `npm run preview`, inspect JavaScript requests in the Network tab, and navigate between pages to verify lazy loading. |
| Track 2 - Custom Hooks & URL-Synchronized State | `frontend/src/hooks/useDebounce.js`, `frontend/src/hooks/useLocalStorage.js`, `frontend/src/pages/AllEventsPage.jsx` | Search for events, change filters, sorting, and pagination, inspect the URL parameters, and refresh or reopen the URL to verify persistence. |
| Track 3 - Rich Interactive UX | `frontend/src/components/dashboard/ItineraryPlanner.jsx`, `frontend/src/hooks/useOptimisticAction.js`, `frontend/src/context/AppDataContext.jsx`, `frontend/src/context/ThemeContext.jsx`, `frontend/src/components/Navbar.jsx`, `frontend/src/styles/index.css` | Save events, open the dashboard, drag events into the weekly schedule, check conflict warnings, test rollback using the error simulation switch, change the theme, refresh the page, and test keyboard shortcuts. |
| Track 4 - Automated Testing & CI/CD | `tests/`, `frontend/vitest.config.js`, `.github/workflows/ci.yml`, `netlify.toml`, `deployment/README.md`, `docs/bonus_testing.pdf` | Run `npm ci`, `npm test`, and `npm run build` inside the frontend directory. Verify the GitHub Actions workflow and check the deployment guide. |

---

# ENTRADA - Event Discovery & Itinerary Planner

## Course Information

- Course: SW 302 - User Interface Development
- Semester: Fall 2026
- University: Zewail City of Science and Technology
- Project Phase: Phase 4 - Advanced Frontend Features & Data Integration

## Team Members

| Name | Student ID |
|---|---|
| Ali Fath Elbab | 202401187 |
| Zeyad Mahmoud Elshayeb | 202401723 |
| Mazen Essam | 202401911 |
| Mohamed Idres | 202401635 |

## Project Overview

ENTRADA is a responsive event discovery and itinerary planning web application that allows users to explore local events, book tickets, save activities, and organize their personal schedules.

The platform also provides an administrative interface for creating, updating, and deleting events while monitoring booking activity and revenue statistics.

The application uses React, Tailwind CSS, an asynchronous mock REST API, centralized state management, and browser-based data persistence.

## Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript
- React
- React Router
- Tailwind CSS
- Vite

### Data and State Management

- React Context API
- Fetch API
- Mock REST API
- LocalStorage
- SessionStorage
- IndexedDB

### Testing and Deployment

- Vitest
- React Testing Library
- GitHub Actions
- Netlify deployment configuration
- Git and GitHub

## Implemented Pages

| Page | Description |
|---|---|
| Home | Featured events, hot events, upcoming events, and event discovery. |
| All Events | Search, filtering, sorting, pagination, and event browsing. |
| Event Details | Event information, ticket selection, venue map, and saved events. |
| Dashboard | Booking statistics, charts, tickets, and itinerary management. |
| Create/Edit Event | Administrative event creation and editing with form validation. |
| Login | User authentication and session management. |
| Register | Account registration with client-side validation. |
| Checkout | Ticket booking, customer information, and simulated payment. |
| Profile | Personal information, preferences, security, and payment management. |

## Core Features

### Event Discovery

- Browse featured and upcoming events.
- Search events by keywords.
- Filter events by date, category, venue, and price.
- Sort and paginate event listings.
- Switch between grid and list views.
- View detailed event information and venue maps.
- Save events and mark events as attending.

### Authentication and Authorization

- User registration and login.
- Persistent authentication sessions.
- User and administrator roles.
- Protected routes.
- Administrative permissions for event management.
- Password hashing for demonstration accounts.

### Event Management

Administrators can:

- Create new events.
- Edit existing events.
- Upload event images.
- Configure ticket tiers.
- Delete events using confirmation dialogs.
- View event and booking statistics.

### Booking and Checkout

- Select ticket types and quantities.
- View booking summaries.
- Enter customer and delivery information.
- Validate checkout forms.
- Complete simulated payments.
- Access booked tickets and download invoice summaries.

### Dashboard and Analytics

The dashboard provides role-based information.

User dashboard:

- Booking statistics.
- Ticket counts.
- Total spending.
- Saved events.
- Booking activity chart.
- Saved events category chart.
- Upcoming bookings.
- Weekly itinerary planner.

Administrator dashboard:

- Published event statistics.
- Total bookings.
- Registered users.
- Revenue summaries.
- Revenue over time chart.
- Bookings by category.
- Recent events and bookings.

### Itinerary Planning

- Save events to a personal itinerary.
- Schedule saved events using drag and drop.
- Display events in a weekly calendar.
- Display booked events as locked calendar entries.
- Detect scheduling conflicts.
- Remove and reschedule saved activities.
- Persist itinerary assignments in browser storage.

## Phase 4 Implementation

### API and Data Integration

The project includes an asynchronous mock REST API implemented through Vite middleware.

The API supports the following operations:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events` | Retrieve the event catalog. |
| GET | `/api/events/:id` | Retrieve an individual event. |
| POST | `/api/events` | Create an event. |
| PATCH | `/api/events/:id` | Update an event. |
| PUT | `/api/events/:id` | Replace event data. |
| DELETE | `/api/events/:id` | Delete an event. |

The main API service is located at:

`frontend/src/services/eventsApi.js`

The mock API middleware is located at:

`frontend/vite.config.js`

The service uses asynchronous requests, HTTP response validation, error handling, and browser storage fallback.

### Global State Management

`AppDataContext.jsx` manages shared application state, including:

- Authentication and user accounts.
- Event collections.
- Bookings.
- Saved and attending events.
- Profile information.
- User preferences.
- Loading and error states.
- Global toast notifications.

`ThemeContext.jsx` manages the application theme and keyboard shortcuts.

### CRUD Operations

Event management supports end-to-end CRUD operations:

- Create events through validated forms.
- Read event collections and individual event details.
- Update existing events through pre-filled forms.
- Delete events after user confirmation.

Application views and dashboard statistics update in response to changes in shared state.

### Loading States and Error Handling

- Loading skeletons.
- Route loading fallback.
- Empty-state messages.
- API error alerts.
- Retry actions.
- Confirmation dialogs.
- Success and error toast notifications.
- Client-side form validation.

### Responsive Design and Accessibility

The application includes:

- Responsive desktop and mobile layouts.
- Semantic HTML elements.
- Accessible form labels.
- ARIA attributes.
- Keyboard navigation support.
- Focus indicators.
- Reduced-motion support.
- Accessible loading and status messages.

---

## Bonus Track 1 - Performance Optimization

### Route-Based Code Splitting

All nine application pages use React.lazy and Suspense.

Instead of loading every page in a single JavaScript bundle, page modules are loaded when their corresponding routes are accessed.

A reusable LazyPage wrapper and a custom PageLoader provide loading feedback while route modules are being downloaded.

### Memoization

The application uses:

- useMemo for event filtering, sorting, and analytics calculations.
- useCallback for reusable event handlers.
- React.memo for event cards and dashboard charts.

Memoized components include:

- EventCard
- AttendanceChart
- CategoryChart

### Performance Results

The following results were recorded before and after Track 1 implementation, prior to integrating the remaining bonus tracks.

| Metric | Before | After | Reduction |
|---|---:|---:|---:|
| Main JavaScript Bundle | 563.74 kB | 298.20 kB | 47.10% |
| Gzip JavaScript Bundle | 149.77 kB | 95.00 kB | 36.57% |

These measurements represent the reduction in the main JavaScript bundle, rather than the total size of every generated JavaScript chunk.

Browser Network inspection also verified that route-specific JavaScript files were requested separately during navigation.

Performance evidence: `docs/bonus_performance.pdf` (to be included in the final submission).

---

## Bonus Track 2 - Custom Hooks & URL State

### Custom React Hooks

The application includes documented reusable hooks inside `frontend/src/hooks/`.

| Hook | Purpose |
|---|---|
| useDebounce | Delays value updates to avoid filtering on every keystroke. |
| useLocalStorage | Persists React state in browser storage. |
| useOptimisticAction | Applies immediate state updates and supports rollback when an operation fails. |

The useDebounce and useLocalStorage hooks include JSDoc documentation.

### URL-Synchronized State

The All Events page uses React Router's useSearchParams to synchronize search and filtering state with the URL.

Supported parameters:

| Parameter | Purpose |
|---|---|
| q | Search query |
| date | Date filter |
| category | Event category |
| venue | Venue filter |
| price | Price filter |
| sort | Sorting option |
| page | Pagination |

Example:

`/events?q=music&sort=price-asc&page=2`

Search and filter selections can be restored from the URL after a refresh. Explicit sorting parameters override locally stored sorting preferences.

---

## Bonus Track 3 - Rich Interactive UX

### Drag-and-Drop Itinerary

The dashboard includes an interactive weekly itinerary planner.

Users can move saved events between calendar slots, detect scheduling conflicts, and organize their activities.

### Optimistic UI

The application applies optimistic state updates for event creation, editing, deletion, and itinerary changes.

The useOptimisticAction hook supports:

- Immediate UI updates.
- Asynchronous operations.
- State rollback on failure.
- Error notifications.

The itinerary planner includes an error simulation control for demonstrating rollback behavior.

### Persistent Theme

The application provides light and dark themes using:

- Theme Context.
- Tailwind CSS.
- CSS theme overrides.
- LocalStorage persistence.

Theme preferences are restored after refreshing the application.

### Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| T | Toggle light/dark theme |
| / | Focus the search input |
| I | Scroll to the itinerary planner when available |
| E | Open All Events |
| H | Open Home |
| D | Open Dashboard when authenticated |
| ? | Display shortcut help |
| Esc | Close supported dialogs |

---

## Bonus Track 4 - Automated Testing & CI/CD

### Automated Tests

The project includes 17 documented automated tests across four test files.

| Test File | Coverage |
|---|---|
| `tests/checkout-page.test.jsx` | Checkout validation and user interactions. |
| `tests/confirm-modal.test.jsx` | Conditional rendering and confirmation actions. |
| `tests/hooks.test.jsx` | Custom hook behavior. |
| `tests/events-api.test.js` | Mocked API responses and error handling. |

Testing tools:

- Vitest
- React Testing Library
- JSDOM
- Testing Library User Event

Testing evidence is available in:

`docs/bonus_testing.pdf`

### Continuous Integration

The GitHub Actions workflow automatically runs on pushes and pull requests.

Workflow file:

`.github/workflows/ci.yml`

Pipeline:

1. Checkout the repository.
2. Configure Node.js.
3. Install dependencies using npm ci.
4. Execute automated tests using npm test.
5. Create a production build using npm run build.

### Deployment

The project includes Netlify deployment configuration and SPA routing support.

- Configuration: `netlify.toml`
- Deployment guide: `deployment/README.md`
- Public application URL: Pending final deployment verification.

---

## Repository Structure

```text
ENTRADA/
├── .github/
│   └── workflows/
├── backend/
├── deployment/
├── docs/
├── frontend/
│   ├── public/
│   │   ├── assets/
│   │   └── data/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── styles/
│   │   └── utils/
│   ├── package.json
│   ├── vite.config.js
│   └── vitest.config.js
├── phase-2-archive/
├── tests/
├── netlify.toml
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js 22
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/ali-fath-elbab/Event-Discovery-Itinerary-Planner.git
cd Event-Discovery-Itinerary-Planner/frontend
```

### Install Dependencies

```bash
npm ci
```

### Start Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The Vite development server also provides the mock REST API. No separate backend process is required.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Run Automated Tests

```bash
npm test
```

## Demo Accounts

### Regular User

Create a new account using the Register page to test user functionality.

### Administrator

Use the project's configured demonstration administrator account to access event management features.

The demonstration administrator credentials should be provided here before final submission.

## Data Persistence

The application uses browser storage to persist supported data, including:

- User accounts and sessions.
- User preferences.
- Theme settings.
- Events and booking information.
- Saved events.
- Itinerary assignments.
- Uploaded images.

The application is a course project prototype and does not process real payments.

The static deployment uses browser-based data fallback rather than a shared production backend. Data is not synchronized between different devices or browsers.

## Project Documentation

- [Documentation Directory](docs/)
- [UI Designs](docs/Ui%20Design/)
- [Wireframes](docs/Wireframe/)
- [Phase 4 Implementation](docs/Phase-4-Events-Implementation.md)
- [Automated Testing Evidence](docs/bonus_testing.pdf)
- [Tests](tests/)
- [Deployment Guide](deployment/README.md)
- [GitHub Actions](https://github.com/ali-fath-elbab/Event-Discovery-Itinerary-Planner/actions)

---

Developed as part of SW 302 - User Interface Development, Fall 2026.
