import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import AccessibilityDeclaration from './pages/AccessibilityDeclaration';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ServicePage from './pages/ServicePage';
import AboutPage from './pages/AboutPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ReviewsPage from './pages/ReviewsPage';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';
import FloatingContactButton from './components/FloatingContactButton';

/** Start each page at the top when navigating between routes inside the app. */
const ScrollReset = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        if (!window.location.hash) window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

/** Old anchor names that may still be linked from outside the site. */
const HASH_ALIASES = { testimonials: 'reviews' };

/**
 * Land on the section named in the URL hash. The browser's own jump happens
 * before the galleries above the target have loaded and pushed it down, so the
 * scroll is repeated a few times - unless the visitor has started scrolling.
 */
const HashScroll = () => {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        const raw = decodeURIComponent(hash.replace(/^#/, ''));
        const id = HASH_ALIASES[raw] || raw;
        if (!id) return undefined;
        let cancelled = false;
        const cancel = () => {
            cancelled = true;
        };
        const events = ['wheel', 'touchstart', 'keydown'];
        events.forEach((name) => window.addEventListener(name, cancel, { passive: true, once: true }));
        const timers = [0, 400, 1200, 2500].map((ms) =>
            setTimeout(() => {
                if (!cancelled) document.getElementById(id)?.scrollIntoView();
            }, ms),
        );
        return () => {
            timers.forEach(clearTimeout);
            events.forEach((name) => window.removeEventListener(name, cancel));
        };
    }, [pathname, hash]);
    return null;
};

/**
 * Routes without a router, so the same tree renders in the browser
 * (BrowserRouter, below) and at build time (StaticRouter, src/prerender.js).
 * A new route must also be added to ROUTES in src/prerender.js to get its own
 * static HTML file and sitemap entry.
 */
export const AppRoutes = () => (
    <>
        <ScrollReset />
        <HashScroll />
        <FloatingContactButton />
        <ScrollToTop />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/accessibility" element={<AccessibilityDeclaration />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </>
);

const App = () => (
    <Router>
        <AppRoutes />
    </Router>
);

export default App;
