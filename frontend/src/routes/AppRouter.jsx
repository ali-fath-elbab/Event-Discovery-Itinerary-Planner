
import { lazy, Suspense, useEffect } from 'react'
import {
  Link,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom'
import { useAppData } from '../context/AppDataContext.jsx'
import AppLayout from '../components/AppLayout.jsx'

const HomePage = lazy(() => import('../pages/HomePage.jsx'))
const DashboardPage = lazy(() => import('../pages/DashboardPage.jsx'))
const AllEventsPage = lazy(() => import('../pages/AllEventsPage.jsx'))
const EventDetailsPage = lazy(() => import('../pages/EventDetailsPage.jsx'))
const LoginPage = lazy(() => import('../pages/LoginPage.jsx'))
const RegisterPage = lazy(() => import('../pages/RegisterPage.jsx'))
const CreateEventPage = lazy(() => import('../pages/CreateEventPage.jsx'))
const CheckoutPage = lazy(() => import('../pages/CheckoutPage.jsx'))
const ProfilePage = lazy(() => import('../pages/ProfilePage.jsx'))

function PageLoader() {
  return (
    <div
      className="flex min-h-[50vh] flex-col items-center justify-center gap-4"
      role="status"
    >
      <div
        className="h-10 w-10 motion-safe:animate-spin rounded-full border-4 border-amber-100 border-t-amber-500"
        aria-hidden="true"
      />

      <p className="text-sm font-medium text-slate-600">
        Loading page...
      </p>
    </div>
  )
}

function LazyPage({ children }) {
  return (
    <Suspense fallback={<PageLoader />}>
      {children}
    </Suspense>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function EventDetailsRoute() {
  const { id } = useParams()
  return <EventDetailsPage key={id} />
}

function RequireAccess({ admin = false }) {
  const { activeUser } = useAppData()
  const location = useLocation()

  if (!activeUser)
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: {
            pathname: location.pathname,
            search: location.search,
            hash: location.hash,
            state: location.state,
          },
        }}
      />
    )

  if (admin && activeUser.role !== 'admin')
    return (
      <div className="min-h-[50vh] p-10 text-center">
        <h1 className="text-2xl font-bold">Access denied</h1>
        <p className="mt-3 text-slate-600">
          Only admins can manage events.
        </p>
        <Link className="mt-5 inline-block font-semibold text-amber-700" to="/">
          Return home
        </Link>
      </div>
    )

  return <Outlet />
}

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center font-sans">
      <p className="text-sm font-bold uppercase tracking-widest text-amber-700">
        404
      </p>

      <h1 className="mt-2 text-4xl font-black text-slate-900">
        Page not found
      </h1>

      <p className="mt-3 text-sm text-slate-600">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/events"
        className="mt-8 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
      >
        Browse all events
      </Link>
    </div>
  )
}

export default function AppRouter() {
  const { authReady } = useAppData()

  if (!authReady)
    return (
      <div className="p-10 text-center text-slate-600" role="status">
        Loading your session…
      </div>
    )

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<AppLayout />}>
          <Route
            path="/"
            element={
              <LazyPage>
                <HomePage />
              </LazyPage>
            }
          />

          <Route
            path="/events"
            element={
              <LazyPage>
                <AllEventsPage />
              </LazyPage>
            }
          />

          <Route
            path="/events/:id"
            element={
              <LazyPage>
                <EventDetailsRoute />
              </LazyPage>
            }
          />

          <Route element={<RequireAccess />}>
            <Route
              path="/checkout"
              element={
                <LazyPage>
                  <CheckoutPage />
                </LazyPage>
              }
            />

            <Route
              path="/dashboard"
              element={
                <LazyPage>
                  <DashboardPage />
                </LazyPage>
              }
            />

            <Route
              path="/profile"
              element={
                <LazyPage>
                  <ProfilePage />
                </LazyPage>
              }
            />
          </Route>

          <Route element={<RequireAccess admin />}>
            <Route
              path="/events/:id/edit"
              element={
                <LazyPage>
                  <CreateEventPage />
                </LazyPage>
              }
            />

            <Route
              path="/create-event"
              element={
                <LazyPage>
                  <CreateEventPage />
                </LazyPage>
              }
            />
          </Route>
        </Route>

        <Route
          path="/login"
          element={
            <LazyPage>
              <LoginPage />
            </LazyPage>
          }
        />

        <Route
          path="/register"
          element={
            <LazyPage>
              <RegisterPage />
            </LazyPage>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
