/**
 * Build-time entry: bundled for Node by scripts/prerender.mjs (never shipped to
 * the browser). Renders each route to an HTML string plus its <head> tags.
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Helmet } from 'react-helmet';
import { AppRoutes } from './App';
import { BUSINESS, SITE_URL } from './config/site';
import { SERVICES, servicePath } from './data/services';

export { BUSINESS, SITE_URL };

/** Every indexable page. Each becomes a static HTML file and a sitemap entry. */
export const ROUTES = [
    { path: '/', priority: '1.0' },
    ...SERVICES.map((service) => ({ path: servicePath(service.slug), priority: '0.9' })),
    { path: '/about', priority: '0.8' },
    { path: '/portfolio', priority: '0.7' },
    { path: '/reviews', priority: '0.6' },
    { path: '/privacy', priority: '0.2' },
    { path: '/accessibility', priority: '0.2' },
];

export const NOT_FOUND_PATH = '/404';

export const SERVICE_SUMMARIES = SERVICES.map((service) => ({
    title: service.title,
    path: servicePath(service.slug),
    summary: service.summary,
}));

export function render(path) {
    const html = renderToString(
        <React.StrictMode>
            <StaticRouter location={path}>
                <AppRoutes />
            </StaticRouter>
        </React.StrictMode>,
    );
    const helmet = Helmet.renderStatic();
    const head = [helmet.title, helmet.meta, helmet.link, helmet.script]
        .map((part) => part.toString())
        .join('');
    return { html, head };
}
