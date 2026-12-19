import React from 'react';
import { Helmet } from 'react-helmet';
import RotemHome from '../sections/Home';
import About from '../sections/About';
import Services from '../sections/Services';
import Footer from '../sections/Footer';
import Navbar from '../sections/Navbar';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import WorkSlider from "../sections/WorkSlider";
import BrandPartners from "../sections/BrandPartners";
import ContactCTA from "../sections/ContactCTA";
import InstagramFeed from "../sections/InstagramFeed";
import Testimonials from "../sections/Testimonials";
import Seo, { businessRef } from '../components/Seo';
import HomeFaq from '../sections/HomeFaq';
import { HOME_FAQS, absoluteUrl } from '../config/site';
import { SERVICES, servicePath } from '../data/services';

const HOME_TITLE = 'רותם יפרח - מאפרת מקצועית ומעצבת גבות בחולון וראשון לציון';
const HOME_DESCRIPTION =
    'רותם יפרח, מאפרת מקצועית ומעצבת גבות מחולון עם 10+ שנות ניסיון. איפור כלות, איפור ערב ואירועים, עיצוב גבות וסדנאות איפור. לתיאום: 053-2509989.';

const homeGraph = [
    {
        '@type': 'OfferCatalog',
        '@id': absoluteUrl('/#services'),
        name: 'שירותי איפור ועיצוב גבות',
        provider: businessRef,
        itemListElement: SERVICES.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
                '@type': 'Service',
                '@id': `${absoluteUrl(servicePath(service.slug))}#service`,
                name: service.title,
                description: service.summary,
                url: absoluteUrl(servicePath(service.slug)),
            },
        })),
    },
    {
        '@type': 'FAQPage',
        '@id': absoluteUrl('/#faq'),
        mainEntity: HOME_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
    },
];

const Home = () => {
    return (
        <div dir="rtl" className="font-primary text-right bg-background text-text overflow-x-hidden">
            <Seo title={HOME_TITLE} description={HOME_DESCRIPTION} path="/" graph={homeGraph} />
            <Helmet>
                <link rel="preload" as="image" href="/hero-home.webp" type="image/webp" fetchpriority="high" />
            </Helmet>
            <Navbar />
            <main>
                <section id="home">
                    <RotemHome />
                </section>
                <section id="work">
                    <WorkSlider />
                </section>
                <section id="about">
                    <About />
                </section>
                <section id="services">
                    <Services />
                </section>
                <section id="brands">
                    <BrandPartners />
                </section>
                <section id="testimonials">
                    <Testimonials />
                </section>
                <section id="faq">
                    <HomeFaq />
                </section>
                <section id="instagram">
                    <InstagramFeed />
                </section>
                <section id="cta">
                    <ContactCTA />
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Home;
