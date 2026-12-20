
# Bonus Features Implemented

| Bonus Track | Implementation Files | TA Testing Instructions |
|---|---|---|
| Track 1 - Performance Optimization & Code Splitting | `frontend/src/routes/AppRouter.jsx`, `frontend/src/components/EventCard.jsx`, `frontend/src/pages/AllEventsPage.jsx`, `frontend/src/pages/DashboardPage.jsx`, `frontend/src/components/dashboard/AttendanceChart.jsx`, `frontend/src/components/dashboard/CategoryChart.jsx` | Run the production build, open the application, inspect JavaScript requests in the Network tab, and navigate between pages to verify lazy loading. |
| Track 2 - Custom Hooks & URL-Synchronized State | `frontend/src/hooks/useDebounce.js`, `frontend/src/hooks/useLocalStorage.js`, `frontend/src/pages/AllEventsPage.jsx` | Search for events, change filters, sorting, and pagination, inspect the URL parameters, and refresh the page to verify state restoration. |
| Track 3 - Rich Interactive UX | `frontend/src/components/dashboard/ItineraryPlanner.jsx`, `frontend/src/hooks/useOptimisticAction.js`, `frontend/src/context/AppDataContext.jsx`, `frontend/src/context/ThemeContext.jsx`, `frontend/src/components/Navbar.jsx`, `frontend/src/styles/index.css` | Save events, drag them into the weekly schedule, check conflict warnings, test rollback using the error simulation switch, change the theme, refresh the page, and test keyboard shortcuts. |
| Track 4 - Automated Testing & CI/CD | `tests/`, `frontend/vitest.config.js`, `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `deployment/README.md`, `docs/bonus_testing.pdf` | Run `npm ci`, `npm test`, and `npm run build` inside the frontend directory. Verify GitHub Actions and visit the deployed application. |

---

# ENTRADA - Event Discovery & Itinerary Planner

## Live Application

[Visit ENTRADA](https://ali-fath-elbab.github.io/Event-Discovery-Itinerary-Planner/)

The application is hosted using GitHub Pages, with automated deployment through GitHub Actions.

## Course Information

- Course: SW 302 - User Interface Development
- Semester: Fall 2026
- University: Zewail City of Science and Technology
- Project Phase: Phase 4 - Advanced Frontend Features & Data Integration

## Team Members

| Name | Student ID | Main Responsibilities | Bonus Track |
|---|---|---|---|
| Mazen Essam | 202401911 | Home and Dashboard | Track 2 |
| Mohamed Idres | 202401635 | Checkout and Profile | Track 1 |
| Ali Fath Elbab | 202401187 | All Events and Event Details | Track 3 |
| Zeyad Mahmoud Elshayeb | 202401723 | Create Event, Login and Registration | Track 4 |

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
- JSDOM
- GitHub Actions
- GitHub Pages
- Git and GitHub

## Implemented Pages

| Page | Description |
|---|---|
| Home | Featured events, hot events, upcoming events, and event discovery. |
| All Events | Search, filtering, sorting, pagination, and event browsing. |
| Event Details | Event information, ticket selection, venue information, and saved events. |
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
- View detailed event information.
- Save events and mark events as attending.

### Authentication and Authorization

- User registration and login.
- Persistent authentication sessions.
- User and administrator roles.
- Protected routes.
- Administrative permissions for event management.
- Client-side password hashing for demonstration purposes.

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
- Access booking history.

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

- Schedule saved events using drag and drop.
- Display events in a weekly calendar.
- Display booked events as locked calendar entries.
- Detect scheduling conflicts.
- Remove and reschedule saved activities.
- Persist itinerary assignments in browser storage.

## Phase 4 Implementation

### API and Data Integration

The project includes an asynchronous mock REST API implemented through Vite middleware.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events` | Retrieve the event catalog. |
| GET | `/api/events/:id` | Retrieve an individual event. |
| POST | `/api/events` | Create an event. |
| PATCH | `/api/events/:id` | Update an event. |
| PUT | `/api/events/:id` | Replace event data. |
| DELETE | `/api/events/:id` | Delete an event. |

Main API service:

`frontend/src/services/eventsApi.js`

Mock API middleware:

`frontend/vite.config.js`

The API service supports asynchronous requests, HTTP response validation, error handling, and browser storage fallback.

The GitHub Pages deployment uses the browser storage fallback because GitHub Pages does not support server-side Vite middleware.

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

These measurements represent the reduction in the main JavaScript bundle rather than the combined size of every generated JavaScript chunk.

Browser Network inspection verified that route-specific JavaScript files were requested separately during navigation.

After integrating all bonus tracks, the main JavaScript bundle measured 302.49 kB, with a gzip size of 96.13 kB in the verified local production build.

[Performance Report](docs/bonus_performance.pdf)

---

## Bonus Track 2 - Custom Hooks & URL State

### Custom React Hooks

The application includes reusable hooks inside `frontend/src/hooks/`.

| Hook | Purpose |
|---|---|
| useDebounce | Delays value updates to avoid filtering on every keystroke. |
| useLocalStorage | Persists React state in browser storage. |
| useOptimisticAction | Applies immediate state updates and supports rollback when an operation fails. |

The useDebounce and useLocalStorage hooks include JSDoc documentation.

### URL-Synchronized State

The All Events page uses React Router's useSearchParams to synchronize search and filtering state with the URL.

Supported state includes:

- Search query.
- Date filter.
- Event category.
- Venue filter.
- Price filter.
- Sorting option.
- Pagination.

Search and filter selections can be restored from the URL after a refresh.

Explicit sorting parameters override locally stored sorting preferences.

---

## Bonus Track 3 - Rich Interactive UX

### Drag-and-Drop Itinerary

The dashboard includes an interactive weekly itinerary planner.

Users can move saved events between calendar slots, detect scheduling conflicts, and organize their activities.

Booked events appear as locked calendar entries.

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

The project includes 17 automated tests across four test files.

| Test File | Tests | Coverage |
|---|---:|---|
| `tests/checkout-page.test.jsx` | 3 | Checkout validation and user interactions. |
| `tests/confirm-modal.test.jsx` | 5 | Conditional rendering and confirmation actions. |
| `tests/hooks.test.jsx` | 5 | Custom hook behavior. |
| `tests/events-api.test.js` | 4 | Mocked API responses and error handling. |
| Total | 17 | All tests passed in the verified local run. |

Testing tools:

- Vitest
- React Testing Library
- JSDOM
- Testing Library User Event

[Automated Testing Report](docs/bonus_testing.pdf)

### Continuous Integration

The GitHub Actions CI workflow automatically runs on pushes and pull requests.

Workflow file:

`.github/workflows/ci.yml`

Pipeline:

1. Checkout the repository.
2. Configure Node.js 22.
3. Install dependencies using npm ci.
4. Execute automated tests using npm test.
5. Create a production build using npm run build.

### Continuous Deployment

The application uses GitHub Pages for static frontend hosting.

Deployment workflow:

`.github/workflows/deploy.yml`

The deployment workflow:

1. Installs project dependencies.
2. Runs automated tests.
3. Builds the application in GitHub Pages mode.
4. Uploads the production build artifact.
5. Deploys the application to GitHub Pages.

### GitHub Pages Configuration

The application includes a dedicated GitHub Pages build mode that:

- Configures the repository-specific base path.
- Uses HashRouter to support refreshing internal routes.
- Resolves public assets using the configured base URL.
- Uses browser storage fallback for API operations.

Local development continues to use BrowserRouter and the Vite mock API.

[Deployment Guide](deployment/README.md)

[GitHub Actions Workflows](https://github.com/ali-fath-elbab/Event-Discovery-Itinerary-Planner/actions)

---

## Repository Structure

```text
ENTRADA/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── backend/
├── deployment/
│   └── README.md
├── docs/
│   ├── project_report.pdf
│   ├── bonus_performance.pdf
│   └── bonus_testing.pdf
├── frontend/
│   ├── public/
│   │   └── assets/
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

The Vite development server provides the mock REST API. No separate backend process is required.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### GitHub Pages Build

```bash
npm run build -- --mode github-pages
```

### Preview GitHub Pages Build

```bash
npm run preview -- --mode github-pages
```

### Run Automated Tests

```bash
npm test
```

## Demo Accounts

### Regular User

Create a new account using the Register page to test user functionality.

### Administrator

| Field | Value |
|---|---|
| Email | `admin@entrada.demo` |
| Password | `Admin123!` |

The demonstration administrator account provides access to:

- Admin Dashboard.
- Event Creation.
- Event Editing.
- Event Deletion.
- Booking and Revenue Statistics.

These credentials are provided for academic evaluation and demonstration purposes only.

## Data Persistence

The application uses browser storage to persist supported data, including:

- User accounts and sessions.
- User preferences.
- Theme settings.
- Events and booking information.
- Saved events.
- Itinerary assignments.
- Uploaded images.

## Project Limitations

ENTRADA is an academic frontend application.

- Payments are simulated.
- Authentication is implemented on the client side for demonstration purposes.
- The mock REST API runs locally through Vite.
- The GitHub Pages deployment uses browser-based data persistence.
- Data is not synchronized between different devices or browsers.
- No shared production database or payment gateway is connected.

## Project Documentation

- [Final Project Report](docs/project_report.pdf)
- [Performance Optimization Report](docs/bonus_performance.pdf)
- [Automated Testing Report](docs/bonus_testing.pdf)
- [Documentation Directory](docs/)
- [UI Designs](docs/Ui%20Design/)
- [Wireframes](docs/Wireframe/)
- [Automated Tests](tests/)
- [Deployment Guide](deployment/README.md)
- [GitHub Actions](https://github.com/ali-fath-elbab/Event-Discovery-Itinerary-Planner/actions)

---

Developed by the ENTRADA team as part of SW 302 - User Interface Development, Fall 2026, Zewail City of Science and Technology.
