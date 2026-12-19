/**
 * Single source of truth for business facts used in visible copy, meta tags,
 * JSON-LD, sitemap.xml and llms.txt. Keep these identical to the Google
 * Business Profile (name / address / phone consistency matters for local SEO).
 */
export const SITE_URL = 'https://rotem-ifrach.co';

export const BUSINESS = {
    name: 'רותם יפרח - אמנית איפור ומעצבת גבות',
    shortName: 'רותם יפרח',
    latinName: 'Rotem Ifrach',
    description:
        'רותם יפרח היא מאפרת מקצועית ומעצבת גבות מחולון, עם למעלה מעשר שנות ניסיון, בוגרת ירין שחף ורוית אסף. ' +
        'מתמחה באיפור כלות, איפור ערב ואירועים, עיצוב גבות וסדנאות איפור.',
    phoneDisplay: '053-2509989',
    phoneIntl: '+972532509989',
    email: 'rotemshuman@gmail.com',
    whatsapp: 'https://wa.link/u26l5v',
    street: 'רחוב עוזי חיטמן',
    city: 'חולון',
    country: 'IL',
    geo: { latitude: 31.9975, longitude: 34.7659 },
    areaServed: ['חולון', 'ראשון לציון', 'תל אביב'],
    openingDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '07:00',
    closes: '23:00',
    googleProfile: 'https://g.page/r/CeAwVxpZoD2rEAE',
    sameAs: [
        'https://www.facebook.com/makeupbyrotemi',
        'https://www.instagram.com/makeupbyrotemi/',
        'https://www.tiktok.com/@rotem.shuman',
        'https://www.threads.net/@makeupbyrotemi',
        'https://g.page/r/CeAwVxpZoD2rEAE',
    ],
    ogImage: `${SITE_URL}/og-image.jpg`,
    logo: `${SITE_URL}/logo.png`,
};

export const absoluteUrl = (path = '/') => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);
