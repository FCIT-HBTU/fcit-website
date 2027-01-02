import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import ErrorBoundary from './components/ErrorBoundary';
import RouteMeta from './components/RouteMeta';
import HomePage from './pages/HomePage';

// Route-level code splitting for secondary pages and heavy 3D/guild modules
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ActivitiesPage = lazy(() => import('./pages/ActivitiesPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const EventDetailPage = lazy(() => import('./pages/EventDetailPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const PublicationsPage = lazy(() => import('./pages/PublicationsPage'));
const GuildDetailPage = lazy(() => import('./pages/GuildDetailPage'));
const DevGuildPage = lazy(() => import('./pages/DevGuildPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const AnnouncementsPage = lazy(() => import('./pages/AnnouncementsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const JoinPage = lazy(() => import('./pages/JoinPage'));

function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        backgroundColor: 'var(--color-antique-parchment, #EBE7DC)',
        color: 'var(--color-ink-charcoal, #3A3835)',
        fontFamily: 'var(--font-mono, monospace)',
        fontSize: '0.75rem',
        letterSpacing: '0.16em',
      }}
    >
      <span>LOADING SECTION...</span>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <RouteMeta />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<RootLayout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="activities" element={<ActivitiesPage />} />
              <Route path="events" element={<EventsPage />} />
              <Route path="events/:slug" element={<EventDetailPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="projects/:slug" element={<ProjectDetailPage />} />
              <Route path="achievements" element={<AchievementsPage />} />
              <Route path="publications" element={<PublicationsPage />} />
              <Route path="working-guilds" element={<Navigate to="/guilds/dev" replace />} />
              <Route path="guilds" element={<Navigate to="/guilds/dev" replace />} />
              <Route path="guilds/dev" element={<GuildDetailPage guildId="devs-guild" />} />
              <Route path="guilds/devs-guild" element={<GuildDetailPage guildId="devs-guild" />} />
              <Route path="guilds/dev-lab" element={<DevGuildPage />} />
              <Route path="guilds/intelligence" element={<GuildDetailPage guildId="intelligence-guild" />} />
              <Route path="guilds/algocrew" element={<GuildDetailPage guildId="algocrew" />} />
              <Route path="guilds/fusion-x" element={<GuildDetailPage guildId="fusion-x" />} />
              <Route path="guilds/:slug" element={<GuildDetailPage />} />
              <Route path="team" element={<TeamPage />} />
              <Route path="people" element={<Navigate to="/team" replace />} />
              <Route path="gallery" element={<GalleryPage />} />
              <Route path="announcements" element={<AnnouncementsPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="join" element={<JoinPage />} />
              {/* Fallback to Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
