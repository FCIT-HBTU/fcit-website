import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_ORIGIN = 'https://fcit-hbtu.github.io/fcit-website';
const DEFAULT_TITLE = 'FCIT — Fraternity of Computer Science & IT · HBTU Kanpur';
const DEFAULT_DESCRIPTION =
  'FCIT — Fraternity of Computer Science & IT, Harcourt Butler Technical University, Kanpur. An experimental technology community for curious minds, builders and researchers.';

const ROUTE_META = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  '/about': {
    title: 'About FCIT — Fraternity of Computer Science & IT · HBTU Kanpur',
    description:
      'Learn about the mission, history, and engineering culture of FCIT at Harcourt Butler Technical University, Kanpur.',
  },
  '/activities': {
    title: 'Activities & Programs · FCIT HBTU Kanpur',
    description:
      'Explore weekly workshops, build sprints, paper reading circles, and technical programs hosted by FCIT.',
  },
  '/events': {
    title: 'Events & Gatherings · FCIT HBTU Kanpur',
    description:
      'Upcoming and past hackathons, seminars, and technical workshops organized by FCIT at HBTU Kanpur.',
  },
  '/projects': {
    title: 'Projects & Builds · FCIT HBTU Kanpur',
    description:
      'Open-source tools, research prototypes, and student software systems engineered by FCIT members.',
  },
  '/achievements': {
    title: 'Achievements & Honors · FCIT HBTU Kanpur',
    description:
      'Hackathon wins, competitive programming milestones, and research recognitions from the FCIT community.',
  },
  '/publications': {
    title: 'Publications & Research · FCIT HBTU Kanpur',
    description:
      'Technical papers, monographs, and engineering notes authored by FCIT students and mentors.',
  },
  '/guilds/dev': {
    title: "Dev's Guild · FCIT Working Guilds · HBTU Kanpur",
    description:
      "Software engineering, systems architecture, and infrastructure community within FCIT at HBTU Kanpur.",
  },
  '/guilds/dev-lab': {
    title: "Dev's Guild 3D Lab · FCIT HBTU Kanpur",
    description:
      "Interactive 3D retro workstation and engineering laboratory for FCIT's Dev's Guild.",
  },
  '/guilds/intelligence': {
    title: 'Intelligence Guild · FCIT Working Guilds · HBTU Kanpur',
    description:
      'Artificial intelligence, machine learning, and research reading circles at FCIT HBTU Kanpur.',
  },
  '/guilds/algocrew': {
    title: 'AlgoCrew · FCIT Working Guilds · HBTU Kanpur',
    description:
      'Algorithms, data structures, and competitive programming guild at FCIT HBTU Kanpur.',
  },
  '/guilds/fusion-x': {
    title: 'Fusion X · FCIT Working Guilds · HBTU Kanpur',
    description:
      'Interdisciplinary research, hardware-software prototyping, and creative technology at FCIT HBTU Kanpur.',
  },
  '/team': {
    title: 'People & Leadership · FCIT HBTU Kanpur',
    description:
      'Meet the faculty advisors, student council, and guild leads guiding FCIT at HBTU Kanpur.',
  },
  '/gallery': {
    title: 'Archival Gallery · FCIT HBTU Kanpur',
    description:
      'Visual archive of FCIT campus spaces, build nights, seminars, and computing culture at HBTU Kanpur.',
  },
  '/announcements': {
    title: 'Official Announcements & Notices · FCIT HBTU Kanpur',
    description:
      'Official notices, circulars, and announcements from FCIT at Harcourt Butler Technical University.',
  },
  '/contact': {
    title: 'Contact & Campus Desk · FCIT HBTU Kanpur',
    description:
      'Reach the FCIT student council and faculty advisory desk at the Department of CSE, HBTU Kanpur.',
  },
  '/join': {
    title: 'Apply for Membership · FCIT HBTU Kanpur',
    description:
      'Membership petition guidelines and application details for HBTU students interested in joining FCIT.',
  },
};

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = ROUTE_META[normalizedPath] || {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
    };

    const canonicalUrl =
      normalizedPath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalizedPath}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertLink('canonical', canonicalUrl);
  }, [pathname]);

  return null;
}

export default RouteMeta;
