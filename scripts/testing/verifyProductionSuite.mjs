import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { findChrome } from '../utils/findChrome.mjs';

const BASE_URL = 'http://127.0.0.1:4173/fcit-website';

const VIEWPORTS = [
  { name: 'Small mobile', width: 320, height: 568 },
  { name: 'Mobile 360', width: 360, height: 800 },
  { name: 'Mobile 375', width: 375, height: 812 },
  { name: 'Mobile 390', width: 390, height: 844 },
  { name: 'Mobile 414', width: 414, height: 896 },
  { name: 'Tablet portrait', width: 768, height: 1024 },
  { name: 'Tablet landscape', width: 1024, height: 768 },
  { name: 'Laptop', width: 1280, height: 720 },
  { name: 'Desktop', width: 1440, height: 900 },
  { name: 'Large desktop', width: 1920, height: 1080 },
];

const ROUTES_TO_CHECK = [
  '/',
  '/about',
  '/events',
  '/projects',
  '/guilds/dev',
  '/guilds/dev-lab',
  '/team',
  '/gallery',
  '/contact',
  '/join',
];

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

async function main() {
  const chromePath = findChrome();
  const previewProc = spawn(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['vite', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'],
    { stdio: 'ignore', shell: true }
  );

  let browser;
  try {
    await waitForServer(`${BASE_URL}/`);
    browser = await chromium.launch({
      executablePath: chromePath,
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });

    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push({ url: page.url(), text: msg.text() });
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push({ url: page.url(), text: err.message });
    });
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().includes('favicon.ico')) {
        failedRequests.push({ url: res.url(), status: res.status() });
      }
    });

    // 1. Route & Title & Refresh check
    const routeResults = [];
    for (const route of ROUTES_TO_CHECK) {
      const target = `${BASE_URL}${route === '/' ? '/' : route}`;
      await page.goto(target, { waitUntil: 'networkidle', timeout: 25000 });
      await page.waitForTimeout(250);
      const title = await page.title();
      const h1Text = await page.locator('h1').first().textContent().catch(() => '');
      routeResults.push({ route, title, h1: (h1Text || '').trim().slice(0, 60) });
    }

    // 2. 10-Viewport Overflow Matrix on key routes
    const matrixRoutes = ['/', '/guilds/dev', '/guilds/dev-lab', '/gallery', '/contact', '/join'];
    const viewportResults = [];
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      const routeOverflows = [];
      for (const route of matrixRoutes) {
        const target = `${BASE_URL}${route === '/' ? '/' : route}`;
        await page.goto(target, { waitUntil: 'domcontentloaded', timeout: 20000 });
        await page.waitForTimeout(200);
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth - window.innerWidth;
        });
        routeOverflows.push({ route, overflow });
      }
      const maxOverflow = Math.max(...routeOverflows.map((r) => r.overflow));
      viewportResults.push({
        viewport: `${vp.width}x${vp.height}`,
        name: vp.name,
        maxOverflow,
        passed: maxOverflow <= 0,
        details: routeOverflows.filter((r) => r.overflow > 0),
      });
    }

    // 3. Automated Accessibility (axe-core WCAG 2.2 AA) on Desktop 1440x900
    await page.setViewportSize({ width: 1440, height: 900 });
    const a11yResults = [];
    for (const route of ['/', '/about', '/contact', '/join', '/events']) {
      const target = `${BASE_URL}${route === '/' ? '/' : route}`;
      await page.goto(target, { waitUntil: 'networkidle', timeout: 20000 });
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      a11yResults.push({
        route,
        violations: results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.length,
        })),
      });
    }

    // 4. Performance Timing on Home (1440x900)
    await page.goto(`${BASE_URL}/`, { waitUntil: 'load', timeout: 25000 });
    await page.waitForTimeout(500);
    const perfMetrics = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const paints = performance.getEntriesByType('paint');
      const fcp = paints.find((p) => p.name === 'first-contentful-paint');
      return {
        domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
        loadMs: nav ? Math.round(nav.loadEventEnd) : null,
        fcpMs: fcp ? Math.round(fcp.startTime) : null,
        transferCount: performance.getEntriesByType('resource').length,
      };
    });

    console.log(JSON.stringify({
      routeResults,
      viewportResults,
      a11yResults,
      perfMetrics,
      consoleErrors,
      pageErrors,
      failedRequests,
    }, null, 2));
  } finally {
    if (browser) await browser.close();
    previewProc.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
