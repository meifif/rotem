import React from 'react';
import { Helmet } from 'react-helmet';
import { BUSINESS, SITE_URL, absoluteUrl } from '../config/site';

const BUSINESS_ID = `${SITE_URL}/#business`;
const PERSON_ID = `${SITE_URL}/#rotem`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const businessRef = { '@id': BUSINESS_ID };
export const personRef = { '@id': PERSON_ID };

const areaServed = BUSINESS.areaServed.map((name) => ({ '@type': 'City', name }));

/** Nodes describing the business itself - included on every page. */
const baseGraph = [
    {
        // BeautySalon is already an Organization; naming both helps simpler parsers.
        '@type': ['BeautySalon', 'Organization'],
        '@id': BUSINESS_ID,
        name: BUSINESS.name,
        alternateName: BUSINESS.latinName,
        description: BUSINESS.description,
        url: `${SITE_URL}/`,
        image: BUSINESS.ogImage,
        logo: BUSINESS.logo,
        telephone: BUSINESS.phoneIntl,
        email: BUSINESS.email,
        address: {
            '@type': 'PostalAddress',
            streetAddress: BUSINESS.street,
            addressLocality: BUSINESS.city,
            addressCountry: BUSINESS.country,
        },
        geo: { '@type': 'GeoCoordinates', ...BUSINESS.geo },
        areaServed,
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: BUSINESS.openingDays,
            opens: BUSINESS.opens,
            closes: BUSINESS.closes,
        },
        founder: { '@id': PERSON_ID },
        sameAs: BUSINESS.sameAs,
    },
    {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: BUSINESS.shortName,
        alternateName: BUSINESS.latinName,
        jobTitle: 'מאפרת מקצועית ומעצבת גבות',
        description: 'מאפרת מקצועית ומעצבת גבות מחולון, עם למעלה מעשר שנות ניסיון, בוגרת ירין שחף ורוית אסף.',
        image: BUSINESS.ogImage,
        worksFor: { '@id': BUSINESS_ID },
        knowsAbout: ['איפור כלות', 'איפור ערב', 'עיצוב גבות', 'סדנאות איפור'],
        url: `${SITE_URL}/`,
        sameAs: BUSINESS.sameAs,
    },
    {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: BUSINESS.name,
        inLanguage: 'he-IL',
        publisher: { '@id': BUSINESS_ID },
    },
];

export const breadcrumbNode = (items) => ({
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
    })),
});

/**
 * Per-page <head>: title, description, canonical, Open Graph / Twitter and
 * JSON-LD. Rendered into the static HTML at build time (scripts/prerender.mjs),
 * so crawlers that do not run JavaScript still see it.
 */
const Seo = ({ title, description, path = '/', image, type = 'website', noindex = false, graph = [] }) => {
    const url = absoluteUrl(path);
    const ogImage = image || BUSINESS.ogImage;
    const jsonLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
            ...baseGraph,
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: title,
                description,
                inLanguage: 'he-IL',
                isPartOf: { '@id': WEBSITE_ID },
                about: { '@id': BUSINESS_ID },
            },
            ...graph,
        ],
    }).replace(/</g, '\\u003c');

    return (
        <Helmet>
            <html lang="he" dir="rtl" />
            <title>{title}</title>
            <meta name="description" content={description} />
            {noindex ? (
                <meta name="robots" content="noindex" />
            ) : (
                <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
            )}
            {!noindex && <link rel="canonical" href={url} />}
            <meta property="og:locale" content="he_IL" />
            <meta property="og:site_name" content={BUSINESS.name} />
            <meta property="og:type" content={type} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={ogImage} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />
            {!noindex && <script type="application/ld+json">{jsonLd}</script>}
        </Helmet>
    );
};

export default Seo;
