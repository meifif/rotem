import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../sections/Navbar';
import Footer from '../sections/Footer';
import About from '../sections/About';
import ContactCTA from '../sections/ContactCTA';
import Seo, { breadcrumbNode, personRef } from '../components/Seo';
import { BUSINESS, absoluteUrl } from '../config/site';
import { SERVICE_CATEGORIES, servicePath } from '../data/services';

const PATH = '/about';

const graph = [
    {
        '@type': 'ProfilePage',
        '@id': `${absoluteUrl(PATH)}#profile`,
        url: absoluteUrl(PATH),
        mainEntity: personRef,
    },
    breadcrumbNode([
        { name: 'בית', path: '/' },
        { name: 'אודות', path: PATH },
    ]),
];

const Fact = ({ label, children }) => (
    <div className="py-5 sm:grid sm:grid-cols-4 sm:gap-6">
        <dt className="text-xs tracking-widest uppercase font-medium text-secondary-strong mb-1 sm:mb-0 sm:pt-1">{label}</dt>
        <dd className="sm:col-span-3 text-text-light leading-relaxed">{children}</dd>
    </div>
);

const linkClass = 'text-secondary-strong hover:text-accent underline underline-offset-4 transition-colors';

const AboutPage = () => (
    <div dir="rtl" className="font-primary text-right bg-background text-text overflow-x-hidden">
        <Seo
            title="אודות רותם יפרח - מאפרת מקצועית ומעצבת גבות בחולון"
            description="רותם יפרח, מאפרת מקצועית ומעצבת גבות מחולון: למעלה מעשר שנות ניסיון, בוגרת ירין שחף ורוית אסף. ניסיון, התמחויות, שעות פעילות ופרטי קשר."
            path={PATH}
            type="profile"
            graph={graph}
        />
        <Navbar />
        <main className="pt-24">
            <header className="bg-background-alt border-b border-secondary/20">
                <div className="container mx-auto px-6 lg:px-12 py-12 md:py-16 max-w-4xl">
                    <h1 className="font-secondary text-display text-primary mb-6">
                        אודות רותם יפרח - מאפרת מקצועית ומעצבת גבות
                    </h1>
                    <p className="text-lg text-text leading-relaxed">{BUSINESS.description}</p>
                </div>
            </header>

            <About />

            <section className="section-luxury" aria-labelledby="facts-heading">
                <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
                    <h2 id="facts-heading" className="font-secondary text-heading text-primary mb-6">
                        בקצרה
                    </h2>
                    <dl className="divide-y divide-border border-t border-b border-border">
                        <Fact label="ניסיון">למעלה מעשר שנות ניסיון כמאפרת מקצועית.</Fact>
                        <Fact label="הכשרה">בוגרת ירין שחף ורוית אסף.</Fact>
                        {SERVICE_CATEGORIES.map((category) => (
                            <Fact key={category.id} label={category.title}>
                                <ul className="flex flex-wrap gap-x-5 gap-y-1">
                                    {category.services.map((service) => (
                                        <li key={service.slug}>
                                            <Link
                                                to={servicePath(service.slug)}
                                                className={`inline-flex items-center min-h-[44px] ${linkClass}`}
                                            >
                                                {service.title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </Fact>
                        ))}
                        <Fact label="מיקום">
                            {BUSINESS.street}, {BUSINESS.city}. משרתת לקוחות מ{BUSINESS.areaServed.join(', ')} והסביבה.
                        </Fact>
                        <Fact label="שעות פעילות">{BUSINESS.hoursText}.</Fact>
                        <Fact label="יצירת קשר">
                            טלפון{' '}
                            <a href={`tel:${BUSINESS.phoneIntl}`} className={linkClass}>{BUSINESS.phoneDisplay}</a>
                            {' · '}
                            <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" className={linkClass}>וואטסאפ</a>
                            {' · '}
                            <a href={`mailto:${BUSINESS.email}`} className={linkClass}>{BUSINESS.email}</a>
                        </Fact>
                        <Fact label="ביקורות">
                            <a href={BUSINESS.googleProfile} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                ביקורות לקוחות בגוגל
                            </a>
                            {' · '}
                            <Link to="/portfolio" className={linkClass}>תיק עבודות</Link>
                        </Fact>
                    </dl>
                </div>
            </section>

            <ContactCTA />
        </main>
        <Footer />
    </div>
);

export default AboutPage;
