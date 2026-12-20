# Bonus Features Implemented

| Bonus Track | Implementation Files | TA Testing Instructions |
|---|---|---|
| **Track 4 - Automated Component Testing & Live CI/CD Deployment (+1)** | `tests/checkout-page.test.jsx`, `tests/confirm-modal.test.jsx`, `tests/hooks.test.jsx`, `tests/events-api.test.js`, `tests/setup.js`, `frontend/vitest.config.js`, `frontend/package.json`, `frontend/package-lock.json`, `.github/workflows/ci.yml`, `netlify.toml`, `frontend/public/404.html`, `deployment/README.md`, `docs/bonus_testing.pdf` | 1. Navigate to `frontend`. 2. Run `npm ci`. 3. Run `npm test` and verify all 17 tests pass. 4. Run `npm run build` and verify the production build succeeds. 5. Open the repository's GitHub Actions tab and verify the workflow passes. 6. Visit the public deployment URL documented in `deployment/README.md` after deployment. |

## Track 4 - Verification Summary

- React Component and Hook Testing: 17 automated tests across 4 test files.
- Form validation: Checkout form validation and invalid submission handling.
- Conditional rendering: Checkout delivery fields and confirmation modal visibility.
- User interactions: Modal buttons, Escape key, checkout delivery selection, and form submission.
- Mocked API states: Successful API response, network failure fallback, HTTP 404 fallback, and HTTP 503 error handling.
- CI Workflow: GitHub Actions runs `npm ci`, `npm test`, and `npm run build` on pushes and pull requests.
- Cloud Hosting: Netlify deployment configuration is provided in `netlify.toml`.
- Testing Evidence: `docs/bonus_testing.pdf` contains the automated testing evidence.
- Live Deployment URL: To be added after the first successful public deployment.

---
# ENTRADA - Event Discovery & Itinerary Planner

## Team Members

- Ali Fath Elbab - 202401187
- Zeyad Mahmoud Elshayeb - 202401723
- Mazen Essam - 202401911
- Mohamed Idres - 202401635

## Project Description

ENTRADA is a web application that allows users to discover events, browse event details, book tickets, and manage their accounts. Administrators can create, edit, and delete events and view booking statistics.

## Current Phase

Phase 3 - Core React Components

## Technologies Used

- HTML5
- CSS3
- JavaScript
- React
- Tailwind CSS
- React Router
- Vite
- Vitest
- React Testing Library
- GitHub Actions
- Netlify
- Local Storage
- Session Storage

## Implemented Pages

- Home Page
- Dashboard Page
- All Events Page
- Event Details Page
- Create and Edit Event Page
- Login Page
- Register Page
- Checkout Page
- Profile Page

## Implemented Features

- Reusable React components.
- Client-side routing and dynamic routes.
- User registration and login.
- Admin and user permissions.
- Event creation, editing, and deletion.
- Event search, filtering, sorting, and pagination.
- Form handling and validation.
- Dynamic dashboard statistics and charts.
- Ticket booking and simulated checkout.
- Profile management.
- Client-side data persistence.
- Responsive desktop and mobile layouts.

## React Implementation

- Props for passing data between components.
- useState for managing component state.
- useEffect for handling side effects.
- Context API for sharing application data.
- React Router for page navigation.
- Local Storage and Session Storage for persistent data.

## Repository Structure

- `docs/` - Wireframes and UI designs.
- `frontend/` - React application source code.
- `backend/` - Reserved for future API integration.
- `tests/` - Automated React component and hook tests, plus manual test cases.
- `deployment/` - Deployment instructions.
- `phase-2-archive/` - Previous static prototype.

## Frontend Structure

- `src/pages/` - Application pages.
- `src/components/` - Reusable UI components.
- `src/context/` - Shared application state.
- `src/data/` - Mock data and data handling.
- `src/hooks/` - Custom React hooks.
- `src/routes/` - Application routing.
- `src/styles/` - Global styles.
- `src/utils/` - Utility functions.
- `public/assets/` - Images and static assets.

## Setup and Run Instructions

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

## Data Handling

The current phase uses local mock data and browser storage. No external backend server is required to run the application.

API integration and itinerary management will be completed in the next phase.

## Documents

- [Documentation](docs/)
- [UI Designs](docs/Ui%20Design/)
- [Wireframes](docs/Wireframe/)
- [Tests](tests/)
