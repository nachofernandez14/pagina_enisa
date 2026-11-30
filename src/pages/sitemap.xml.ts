import type { APIRoute } from 'astro';

const pages = ['/', '/politica-de-privacidad'];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://enisa.com.ar');
  const urls = pages.map((path) => {
    const loc = new URL(path, base).href;
    return `  <url><loc>${loc}</loc></url>`;
  }).join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
