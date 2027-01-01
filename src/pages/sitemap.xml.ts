import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

const ROUTES = [
  { path: '/', lastmod: '2027-01-01', priority: '1.0' },
  { path: '/writing/scaling-coder-and-upstream-prs.html', lastmod: '2027-01-01', priority: '0.9' },
  { path: '/writing/zero-token-guardrails-for-ai-agents.html', lastmod: '2027-01-01', priority: '0.9' },
  { path: '/2021/03/07/getting-started.html', lastmod: '2021-03-07', priority: '0.6' },
];

export const GET: APIRoute = () => {
  const urls = ROUTES.map(
    ({ path, lastmod, priority }) =>
      `  <url>\n    <loc>${new URL(path, SITE.url).toString()}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`,
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
