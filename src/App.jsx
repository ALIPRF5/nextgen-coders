import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import StartupLayout from './components/StartupLayout'

const Landing = lazy(() => import('./pages/Landing'))
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Tracks = lazy(() => import('./pages/Tracks'))
const Events = lazy(() => import('./pages/Events'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Board = lazy(() => import('./pages/Board'))
const Join = lazy(() => import('./pages/Join'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Privacy'))
const StartupHome = lazy(() => import('./pages/startup/StartupHome'))
const StartupServices = lazy(() => import('./pages/startup/Services'))
const StartupProjects = lazy(() => import('./pages/startup/Projects'))
const StartupFounders = lazy(() => import('./pages/startup/Founders'))
const StartupContact = lazy(() => import('./pages/startup/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Old root-level club URLs keep working for bookmarks and shared links.
const LEGACY_CLUB_PATHS = [
  'about',
  'tracks',
  'events',
  'gallery',
  'board',
  'join',
  'contact',
]

function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[40vh] items-center justify-center"
    >
      <div
        aria-hidden="true"
        className="h-6 w-6 animate-spin rounded-full border border-line border-t-accent"
      />
      <span className="sr-only">Chargement / Loading</span>
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Landing />} />

          {LEGACY_CLUB_PATHS.map((path) => (
            <Route
              key={path}
              path={`/${path}`}
              element={<Navigate to={`/club/${path}`} replace />}
            />
          ))}

          <Route path="/club" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="tracks" element={<Tracks />} />
            <Route path="events" element={<Events />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="board" element={<Board />} />
            <Route path="join" element={<Join />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="/startup" element={<StartupLayout />}>
            <Route index element={<StartupHome />} />
            <Route path="services" element={<StartupServices />} />
            <Route path="projects" element={<StartupProjects />} />
            <Route path="founders" element={<StartupFounders />} />
            <Route path="contact" element={<StartupContact />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route element={<Layout />}>
            <Route path="privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
