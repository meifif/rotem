import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import AccessibilityDeclaration from './pages/AccessibilityDeclaration';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ServicePage from './pages/ServicePage';
import AboutPage from './pages/AboutPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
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

/**
 * Routes without a router, so the same tree renders in the browser
 * (BrowserRouter, below) and at build time (StaticRouter, src/prerender.js).
 * A new route must also be added to ROUTES in src/prerender.js to get its own
 * static HTML file and sitemap entry.
 */
export const AppRoutes = () => (
    <>
        <ScrollReset />
        <FloatingContactButton />
        <ScrollToTop />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/accessibility" element={<AccessibilityDeclaration />} />
            <Route path="/portfolio" element={<Portfolio />} />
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
