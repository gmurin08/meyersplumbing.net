import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://meyersplumbing.net';

// Pages that should not be in the sitemap (confirmation pages are noindex).
const EXCLUDE = new Set(['/thank-you', '/booking-complete']);

/**
 * Builds the sitemap from the page files in src/app, so it can never list a
 * page that doesn't exist or miss a new one.
 *
 * lastModified is deliberately omitted: on a fresh deploy every file has the
 * same checkout time, and Google stops trusting lastmod values that are always
 * "now". Add real per-page dates here if they are ever tracked.
 */
function collectRoutes(dir, base = '') {
  const routes = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name === 'api' || entry.name.startsWith('_') || entry.name.startsWith('(') || entry.name.startsWith('[')) continue;
      routes.push(...collectRoutes(path.join(dir, entry.name), `${base}/${entry.name}`));
    } else if (/^page\.(js|jsx|ts|tsx)$/.test(entry.name)) {
      routes.push(base || '/');
    }
  }
  return routes;
}

function priorityFor(route) {
  if (route === '/') return 1.0;
  if (route === '/services/emergency-services') return 0.9;
  if (route === '/services' || route === '/service-areas') return 0.8;
  if (route.startsWith('/services/') || route.startsWith('/service-areas/')) return 0.8;
  if (route === '/privacy-policy' || route === '/terms-of-service') return 0.3;
  return 0.6;
}

export default function sitemap() {
  const appDir = path.join(process.cwd(), 'src', 'app');
  return collectRoutes(appDir)
    .filter((route) => !EXCLUDE.has(route))
    .sort((a, b) => a.localeCompare(b))
    .map((route) => ({
      url: `${SITE}${route === '/' ? '' : route}`,
      changeFrequency: route === '/' ? 'weekly' : 'monthly',
      priority: priorityFor(route),
    }));
}
