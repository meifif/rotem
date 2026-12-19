/**
 * Runs after `react-scripts build`.
 *
 * The site is hosted on GitHub Pages, which only serves files that exist. A
 * client-rendered SPA therefore answers every route except "/" with HTTP 404
 * and an empty <div id="root">, which search engines will not index and AI
 * crawlers (which do not run JavaScript) cannot read. This script renders every
 * route to its own static HTML file, and writes sitemap.xml, robots.txt and
 * llms.txt from the same data.
 */
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(root, 'build');
const bundlePath = path.join(root, 'node_modules', '.cache', 'prerender', 'prerender.cjs');

// 1. Bundle the app for Node (styles and images are irrelevant to the markup).
await build({
    entryPoints: [path.join(root, 'src', 'prerender.js')],
    outfile: bundlePath,
    bundle: true,
    platform: 'node',
    format: 'cjs',
    logLevel: 'warning',
    loader: {
        '.js': 'jsx',
        '.css': 'empty',
        '.png': 'empty',
        '.jpg': 'empty',
        '.jpeg': 'empty',
        '.svg': 'empty',
        '.webp': 'empty',
    },
    define: {
        'process.env.NODE_ENV': '"production"',
        'process.env.PUBLIC_URL': '""',
    },
});

const app = createRequire(import.meta.url)(bundlePath);
const { render, ROUTES, NOT_FOUND_PATH, SITE_URL, BUSINESS, SERVICE_SUMMARIES } = app;

// 2. Render each route into the HTML shell produced by react-scripts.
const template = await readFile(path.join(buildDir, 'index.html'), 'utf8');
const ROOT_TAG = '<div id="root"></div>';
if (!template.includes(ROOT_TAG) || !template.includes('</head>')) {
    throw new Error('prerender: build/index.html does not look like the expected CRA shell');
}

function page(routePath, { hydrate = true } = {}) {
    const { html, head } = render(routePath);
    if (!head.includes('<title')) {
        throw new Error(`prerender: ${routePath} rendered without a <title> - is <Seo> missing?`);
    }
    const rootOpen = hydrate ? '<div id="root">' : '<div id="root" data-no-hydrate>';
    return template
        .replace('</head>', `${head}</head>`)
        .replace(ROOT_TAG, `${rootOpen}${html}</div>`);
}

// "/" -> index.html, "/services/x" -> services/x.html (GitHub Pages serves
// x.html at /x, so URLs stay free of trailing slashes).
const fileFor = (routePath) => (routePath === '/' ? 'index.html' : `${routePath.slice(1)}.html`);

const pages = ROUTES.map((route) => [fileFor(route.path), page(route.path)]);
// Served by GitHub Pages for any unknown URL; the app then renders the route itself.
pages.push(['404.html', page(NOT_FOUND_PATH, { hydrate: false })]);

for (const [file, html] of pages) {
    const target = path.join(buildDir, file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html);
}

// 3. sitemap.xml, robots.txt, llms.txt
const urlFor = (routePath) => (routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${routePath}`);
const today = new Date().toISOString().slice(0, 10);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
    (route) => `  <url>
    <loc>${urlFor(route.path)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${route.priority}</priority>
  </url>`,
).join('\n')}
</urlset>
`;
await writeFile(path.join(buildDir, 'sitemap.xml'), sitemap);

// Search and AI crawlers are all welcome: being read is the point of the site.
const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
await writeFile(path.join(buildDir, 'robots.txt'), robots);

const llms = `# ${BUSINESS.name}

> ${BUSINESS.description}

- טלפון: ${BUSINESS.phoneDisplay}
- וואטסאפ: ${BUSINESS.whatsapp}
- כתובת: ${BUSINESS.street}, ${BUSINESS.city}
- אזורי שירות: ${BUSINESS.areaServed.join(', ')}
- שעות פעילות: ${BUSINESS.hoursText}
- ביקורות בגוגל: ${BUSINESS.googleProfile}

## שירותים

${SERVICE_SUMMARIES.map((s) => `- [${s.title}](${urlFor(s.path)}): ${s.summary}`).join('\n')}

## עמודים נוספים

- [אודות רותם יפרח](${urlFor('/about')}): ניסיון, הכשרה, שעות פעילות ופרטי קשר
- [תיק עבודות](${urlFor('/portfolio')}): תמונות של עבודות איפור
- [ביקורות לקוחות](${urlFor('/reviews')}): ביקורות שכתבו לקוחות בגוגל, בטקסט מלא
`;
await writeFile(path.join(buildDir, 'llms.txt'), llms);

console.log(`prerender: wrote ${pages.length} pages, sitemap.xml, robots.txt, llms.txt`);
