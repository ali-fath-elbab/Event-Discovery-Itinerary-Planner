# ENTRADA - Deployment Guide

## Hosting Platform

ENTRADA uses Netlify to host the React frontend as a public static website.

- Platform: Netlify
- Framework: React + Vite
- Repository: https://github.com/ali-fath-elbab/Event-Discovery-Itinerary-Planner
- Configuration: `netlify.toml`
- Initial hosting branch: `bonus/track-4-testing-cicd`

## Live Application

**Public URL:** Pending first successful Netlify deployment.

The public URL will be added after successful deployment and testing.

## Build Configuration

| Setting | Value |
|---|---|
| Base directory | `frontend` |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node.js | 22 |
| SPA routing | Redirects frontend routes to `/index.html` |
| API fallback | `/api/*` returns HTTP 404 |

Netlify publishes `frontend/dist`.

## Deploy from GitHub

1. Push the `bonus/track-4-testing-cicd` branch to GitHub.
2. Sign in to https://app.netlify.com/.
3. Select Add new project.
4. Select Import an existing project.
5. Connect GitHub and authorize repository access.
6. Select `ali-fath-elbab/Event-Discovery-Itinerary-Planner`.
7. Select `bonus/track-4-testing-cicd` as the initial production branch.
8. Verify the build settings from `netlify.toml`.
9. Deploy the website.
10. Open the generated URL and test the application.
11. Add the final public URL to this file and the root README.

After merging the bonus branch into `main`, change the Netlify production branch to `main`.

## Deployment Verification

After deployment:

1. Open the home page.
2. Navigate to the Events page.
3. Open an event details page.
4. Refresh a frontend route directly to verify SPA routing.
5. Open `/checkout` without a selected booking.
6. Verify that `/api/events` returns HTTP 404.
7. Test navigation and responsive layouts.

## Data and API Limitations

The current application uses a Vite in-process mock API during local development and browser storage for fallback persistence.

The Vite mock API is not deployed as a production backend.

On the static Netlify deployment:

- `/api/*` returns HTTP 404.
- `eventsApi.js` uses its existing local fallback.
- Demo events are included in the frontend catalog.
- Created, edited, saved, and attending events use browser storage where supported.
- Data is local to each visitor's browser and is not synchronized between users or devices.
- Authentication and checkout are demonstrations. No real payment is processed.

A shared production database and hosted backend API are outside the scope of this static frontend deployment.

## Continuous Integration

GitHub Actions workflow:

`.github/workflows/ci.yml`

It runs on every push and pull request:

1. Checkout repository.
2. Set up Node.js 22.
3. Run `npm ci`.
4. Run `npm test`.
5. Run `npm run build`.

## Local Verification

From the repository root, navigate to `frontend` and run:

- `npm ci`
- `npm test`
- `npm run build`

Production output:

`frontend/dist/`

## Configuration Files

- `netlify.toml` - Netlify build and routing configuration.
- `frontend/public/404.html` - API fallback 404 page.
- `.github/workflows/ci.yml` - Automated testing and build workflow.
- `frontend/vitest.config.js` - Vitest configuration.
