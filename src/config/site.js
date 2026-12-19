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
    whatsappNumber: '972532509989',
    street: 'רחוב עוזי חיטמן',
    city: 'חולון',
    country: 'IL',
    geo: { latitude: 31.9975, longitude: 34.7659 },
    areaServed: ['חולון', 'ראשון לציון', 'תל אביב'],
    openingDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '07:00',
    closes: '23:00',
    hoursText: 'ימים ראשון עד שישי, 07:00-23:00, בתיאום מראש',
    googleProfile: 'https://g.page/r/CeAwVxpZoD2rEAE',
    // Same profile, opened in Google Search instead of Google Maps.
    googleSearchProfile: 'https://share.google/SxFJkuqGQvO8yS6pq',
    easy: 'https://easy.co.il/page/10142363',
    sameAs: [
        'https://www.facebook.com/makeupbyrotemi',
        'https://www.instagram.com/makeupbyrotemi/',
        'https://www.tiktok.com/@rotem.shuman',
        'https://www.threads.net/@makeupbyrotemi',
        'https://g.page/r/CeAwVxpZoD2rEAE',
        'https://easy.co.il/page/10142363',
    ],
    ogImage: `${SITE_URL}/og-image.jpg`,
    logo: `${SITE_URL}/logo.png`,
};

/** WhatsApp chat with Rotem, opened with `text` already typed in. */
export const whatsappUrl = (text) =>
    `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const absoluteUrl = (path = '/') => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

/**
 * Questions people (and AI assistants) ask about the business as a whole.
 * Shown on the homepage and published as FAQPage structured data.
 * Keep answers short, factual and self-contained.
 */
export const HOME_FAQS = [
    {
        q: 'מי היא רותם יפרח?',
        a: 'רותם יפרח היא מאפרת מקצועית ומעצבת גבות מחולון, עם למעלה מעשר שנות ניסיון. היא בוגרת ירין שחף ורוית אסף, ומתמחה באיפור כלות, איפור ערב ואירועים, עיצוב גבות וסדנאות איפור.',
    },
    {
        q: 'אילו שירותים רותם יפרח מציעה?',
        a: 'איפור כלות, איפור ערב ואירועים, איפור לאירועים עסקיים, איפור לבת מצווה וימי הולדת, איפור לנערות, איפור לבמה, צילומים וטלוויזיה, ציורי פנים ועיצוב גבות, וכן סדנאות איפור - אישית, קבוצתית וסדנה ליום הולדת.',
        showServices: true,
    },
    {
        q: 'איפה נמצא העסק ולאילו אזורים השירות ניתן?',
        a: `רותם יפרח מקבלת לקוחות ב${BUSINESS.street} ב${BUSINESS.city}, ומשרתת לקוחות מ${BUSINESS.areaServed.join(', ')} והסביבה.`,
    },
    {
        q: 'מהן שעות הפעילות?',
        a: `שעות הפעילות הן ${BUSINESS.hoursText}.`,
    },
    {
        q: 'איך קובעים תור?',
        a: `קובעים תור בהודעת וואטסאפ או בטלפון ${BUSINESS.phoneDisplay}. לאיפור כלות ולאירועים מומלץ לתאם פגישת ייעוץ מראש.`,
    },
    {
        q: 'כמה עולים שירותי האיפור?',
        a: `המחיר נקבע לפי סוג השירות, היקפו והמיקום. להצעת מחיר מדויקת אפשר לשלוח הודעה בוואטסאפ או להתקשר ${BUSINESS.phoneDisplay}.`,
    },
];
