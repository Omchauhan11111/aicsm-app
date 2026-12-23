// Writes each page as ready HTML after the build, so Google and slow phones get full content at once.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { render, pages, notFoundMeta, schemaFor, siteUrl } from './dist-ssr/entry-server.js';

const dist = new URL('./dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');

const targets = [
  ...pages.map((page) => ({ ...page, file: page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html` })),
  { ...notFoundMeta, path: '/404', file: '404.html' },
];

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

// Tags for Google, AI assistants, and link previews on WhatsApp and Facebook.
function headFor(page) {
  const title = escape(page.title);
  const description = escape(page.description);
  const tags = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`];
  if (page.path === '/404') return [...tags, '<meta name="robots" content="noindex" />'];
  const url = siteUrl + page.path;
  return [
    ...tags,
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="AICSM" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}/images/about/classroom.webp" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(schemaFor(page)).replaceAll('<', '\\u003c')}</script>`,
  ];
}

for (const page of targets) {
  const html = template
    .replace('<!--head-->', () => headFor(page).join('\n    '))
    .replace('<!--app-->', () => render(page.path));
  await writeFile(new URL(page.file, dist), html);
  console.log(`Prerendered ${page.path} -> dist/${page.file}`);
}

const urls = pages.map(({ path }) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n');
await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile(new URL('robots.txt', dist), `User-agent: *\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

await rm(new URL('./dist-ssr', import.meta.url), { recursive: true, force: true });
