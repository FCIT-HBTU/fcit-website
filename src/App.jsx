import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import ProjectsPage from './pages/ProjectsPage';
import GalleryPage from './pages/GalleryPage';
import AnnouncementsPage from './pages/AnnouncementsPage';

// Lazy-load heavy & secondary routes so initial homepage load stays lean
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ActivitiesPage = lazy(() => import('./pages/ActivitiesPage').then((m) => ({ default: m.ActivitiesPage })));
const EventDetailPage = lazy(() => import('./pages/EventDetailPage').then((m) => ({ default: m.EventDetailPage })));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage })));
const PublicationsPage = lazy(() => import('./pages/PublicationsPage').then((m) => ({ default: m.PublicationsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const GuildDetailPage = lazy(() => import('./pages/GuildDetailPage'));
const DevGuildPage = lazy(() => import('./pages/DevGuildPage'));

const RouteFallback = () => (
  <div
    style={{ minHeight: '100vh', background: 'var(--bg-primary, #FFF8E8)' }}
    aria-hidden="true"
  />
);

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<Suspense fallback={<RouteFallback />}><AboutPage /></Suspense>} />
          <Route path="activities" element={<Suspense fallback={<RouteFallback />}><ActivitiesPage /></Suspense>} />
          <Route path="events" element={<EventsPage />} />
          <Route path="events/:slug" element={<Suspense fallback={<RouteFallback />}><EventDetailPage /></Suspense>} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<Suspense fallback={<RouteFallback />}><ProjectDetailPage /></Suspense>} />
          <Route path="achievements" element={<Suspense fallback={<RouteFallback />}><AchievementsPage /></Suspense>} />
          <Route path="publications" element={<Suspense fallback={<RouteFallback />}><PublicationsPage /></Suspense>} />
          <Route path="working-guilds" element={<Navigate to="/guilds/dev" replace />} />
          <Route path="guilds" element={<Navigate to="/guilds/dev" replace />} />
          <Route
            path="guilds/dev"
            element={
              <Suspense fallback={<RouteFallback />}>
                <GuildDetailPage guildId="devs-guild" />
              </Suspense>
            }
          />
          <Route
            path="guilds/devs-guild"
            element={
              <Suspense fallback={<RouteFallback />}>
                <GuildDetailPage guildId="devs-guild" />
              </Suspense>
            }
          />
          <Route
            path="guilds/dev-lab"
            element={
              <Suspense fallback={<RouteFallback />}>
                <DevGuildPage />
              </Suspense>
            }
          />
          <Route
            path="guilds/intelligence"
            element={
              <Suspense fallback={<RouteFallback />}>
                <GuildDetailPage guildId="intelligence-guild" />
              </Suspense>
            }
          />
          <Route
            path="guilds/algocrew"
            element={
              <Suspense fallback={<RouteFallback />}>
                <GuildDetailPage guildId="algocrew" />
              </Suspense>
            }
          />
          <Route
            path="guilds/fusion-x"
            element={
              <Suspense fallback={<RouteFallback />}>
                <GuildDetailPage guildId="fusion-x" />
              </Suspense>
            }
          />
          <Route
            path="guilds/:slug"
            element={
              <Suspense fallback={<RouteFallback />}>
                <GuildDetailPage />
              </Suspense>
            }
          />
          <Route
            path="team"
            element={
              <Suspense fallback={<RouteFallback />}>
                <TeamPage />
              </Suspense>
            }
          />
          <Route path="people" element={<Navigate to="/team" replace />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="announcements" element={<AnnouncementsPage />} />
          <Route path="contact" element={<Suspense fallback={<RouteFallback />}><ContactPage /></Suspense>} />
          <Route path="join" element={<Navigate to="/" replace />} />
          {/* Fallback to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
