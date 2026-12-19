import React from 'react';
import { ExternalLink } from 'lucide-react';
import Navbar from '../sections/Navbar';
import Footer from '../sections/Footer';
import ContactCTA from '../sections/ContactCTA';
import Seo, { breadcrumbNode } from '../components/Seo';
import { GOOGLE_REVIEWS_URL, REVIEWS, ReviewCard } from '../sections/Testimonials';
import data from '../data/testimonials.json';

// Reviews are shown as plain text only. No Review / AggregateRating markup:
// Google ignores ratings a business publishes about itself.
const reviewsGraph = [
    breadcrumbNode([
        { name: 'בית', path: '/' },
        { name: 'ביקורות', path: '/reviews' },
    ]),
];

const ReviewsPage = () => (
    <div dir="rtl" className="font-primary text-right bg-background text-text min-h-screen overflow-x-hidden">
        <Seo
            title="ביקורות לקוחות על רותם יפרח - מאפרת ומעצבת גבות"
            description={`${REVIEWS.length} ביקורות שכתבו לקוחות בגוגל על רותם יפרח, מאפרת מקצועית ומעצבת גבות מחולון: איפור כלות, איפור ערב, עיצוב גבות וסדנאות איפור.`}
            path="/reviews"
            graph={reviewsGraph}
        />
        <Navbar />
        <main id="reviews" className="pt-24">
            <header className="bg-background-alt border-b border-secondary/20">
                <div className="container mx-auto px-6 lg:px-12 py-12 md:py-16 max-w-4xl text-center">
                    <h1 className="font-secondary text-display text-primary mb-6">
                        ביקורות לקוחות על רותם יפרח
                    </h1>
                    <p className="text-lg text-text leading-relaxed">
                        {`בעמוד הזה מופיעות ${REVIEWS.length} ביקורות שכתבו לקוחות בעמוד העסק של רותם יפרח בגוגל, כלשונן.`}
                        {data.lastUpdated ? ` עודכן לאחרונה: ${data.lastUpdated}.` : ''}
                    </p>
                    <a
                        href={GOOGLE_REVIEWS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-[44px] mt-6 px-4 py-2 text-sm tracking-widest uppercase font-medium text-secondary-strong hover:text-accent transition-colors duration-300"
                    >
                        <span>לקריאה ולכתיבת ביקורת בגוגל</span>
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden />
                    </a>
                </div>
            </header>

            <div className="container mx-auto px-6 lg:px-12 py-12 md:py-16">
                <ul className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
                    {REVIEWS.map((item, index) => (
                        <li key={item.reviewId || item.profile_url || index}>
                            <ReviewCard item={item} className="h-full" />
                        </li>
                    ))}
                </ul>
            </div>
        </main>
        <ContactCTA />
        <Footer />
    </div>
);

export default ReviewsPage;
