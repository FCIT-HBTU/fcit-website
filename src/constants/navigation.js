/**
 * Centralized navigation configuration for the FCIT header and mobile drawer.
 * Extracted from Navbar.jsx without changing labels, order, or routes.
 */

export const WORKING_GUILDS_OPTIONS = [
  {
    id: 'devs-guild',
    name: "DEV'S GUILD",
    domain: 'Software engineering & architecture',
    path: '/guilds/dev',
    num: '01',
  },
  {
    id: 'intelligence-guild',
    name: 'INTELLIGENCE GUILD',
    domain: 'Artificial intelligence & machine learning',
    path: '/guilds/intelligence',
    num: '02',
  },
  {
    id: 'algocrew',
    name: 'ALGOCREW',
    domain: 'Algorithms & competitive programming',
    path: '/guilds/algocrew',
    num: '03',
  },
  {
    id: 'fusion-x',
    name: 'FUSION X',
    domain: 'Interdisciplinary research & innovation',
    path: '/guilds/fusion-x',
    num: '04',
  },
];

export const PRIMARY_LINKS_BEFORE = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
];

export const PRIMARY_LINKS_AFTER = [
  { label: 'Projects', path: '/projects' },
  { label: 'Events', path: '/events' },
  { label: 'People', path: '/team' },
];

export const MORE_LINKS = [
  { label: 'Achievements', path: '/achievements', num: '07' },
  { label: 'Gallery', path: '/gallery', num: '08' },
  { label: 'Announcements', path: '/announcements', num: '09' },
  { label: 'Publications', path: '/publications', num: '10' },
  { label: 'Contact', path: '/contact', num: '11' },
];
