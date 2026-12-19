import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ArrowLeft, ChevronLeft } from 'lucide-react';
import Navbar from '../sections/Navbar';
import Footer from '../sections/Footer';
import ContactCTA from '../sections/ContactCTA';
import CtaButton from '../sections/services/shared/CtaButton';
import Seo, { breadcrumbNode, businessRef } from '../components/Seo';
import NotFound from './NotFound';
import { cloudinarySrcSet, fetchImagesByTag } from '../config/imageSource';
import { BUSINESS, absoluteUrl } from '../config/site';
import { SERVICES, getServiceBySlug, servicePath, serviceWhatsappUrl } from '../data/services';

/** Slick's own arrows are labelled "Previous" / "Next" in English. */
const SliderArrow = ({ className, style, onClick, label }) => (
    <button type="button" className={className} style={style} onClick={onClick} aria-label={label} />
);

const sliderSettings = {
    dots: true,
    infinite: true,
    rtl: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    adaptiveHeight: false,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    prevArrow: <SliderArrow label="התמונה הקודמת" />,
    nextArrow: <SliderArrow label="התמונה הבאה" />,
};

const SINGLE_IMAGE_SETTINGS = { infinite: false, autoplay: false, dots: false, arrows: false, swipe: false };

const Gallery = ({ tag, fallbackTag, title }) => {
    const [images, setImages] = useState([]);

    // The service's own photos; the fallback tag is used only while it has none.
    useEffect(() => {
        let cancelled = false;
        setImages([]);
        (async () => {
            let urls = await fetchImagesByTag(tag);
            if (urls.length === 0 && fallbackTag) urls = await fetchImagesByTag(fallbackTag);
            if (!cancelled) setImages(urls);
        })();
        return () => {
            cancelled = true;
        };
    }, [tag, fallbackTag]);

    const sliderRef = useRef(null);

    // Slick can measure 0 width or misplace the track on first paint (RTL, async image URLs).
    // Refresh layout after mount / when the image list changes so the first slide is visible.
    useLayoutEffect(() => {
        if (!images?.length) return undefined;
        const inner = sliderRef.current?.innerSlider;
        if (!inner?.onWindowResized) return undefined;
        let cancelled = false;
        const id = requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (!cancelled) inner.onWindowResized();
            });
        });
        return () => {
            cancelled = true;
            cancelAnimationFrame(id);
        };
    }, [images]);

    if (!images || images.length === 0) return null;

    return (
        <section aria-label={`גלריית ${title}`} className="mb-16">
            <div className="max-w-2xl mx-auto">
                {/* With one photo slick still clones it for the infinite loop: show it once, no carousel. */}
                <Slider ref={sliderRef} {...sliderSettings} {...(images.length === 1 ? SINGLE_IMAGE_SETTINGS : {})}>
                    {images.map((image, index) => (
                        <div key={image} className="px-1">
                            <div className="relative overflow-hidden bg-background-alt">
                                <div className="aspect-[4/5]">
                                    <img
                                        src={image}
                                        srcSet={cloudinarySrcSet(image, [700, 1400])}
                                        sizes="(min-width: 768px) 672px, 100vw"
                                        alt={`${title} - עבודה של רותם יפרח, תמונה ${index + 1}`}
                                        className="w-full h-full object-cover"
                                        loading={index === 0 ? undefined : 'lazy'}
                                        decoding="async"
                                        onLoad={
                                            index === 0
                                                ? () => sliderRef.current?.innerSlider?.onWindowResized?.()
                                                : undefined
                                        }
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </section>
    );
};

const ServicePage = () => {
    const { slug } = useParams();
    const service = getServiceBySlug(slug);

    if (!service) return <NotFound />;

    const path = servicePath(service.slug);
    const url = absoluteUrl(path);
    const breadcrumbs = [
        { name: 'בית', path: '/' },
        { name: 'שירותים', path: '/#services' },
        { name: service.title, path },
    ];
    const otherServices = SERVICES.filter((s) => s.slug !== service.slug);
    const ctaLink = serviceWhatsappUrl(service);
    // Shown only once a price / duration has been approved and added in src/data/services.js.
    const facts = [
        service.priceFrom && { label: 'מחיר', value: `החל מ-${service.priceFrom}` },
        service.duration && { label: 'משך', value: service.duration },
    ].filter(Boolean);

    const graph = [
        {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: service.title,
            serviceType: service.title,
            description: service.summary,
            url,
            provider: businessRef,
            areaServed: BUSINESS.areaServed.map((name) => ({ '@type': 'City', name })),
            availableChannel: {
                '@type': 'ServiceChannel',
                serviceUrl: ctaLink,
                servicePhone: BUSINESS.phoneIntl,
            },
        },
        breadcrumbNode([
            { name: 'בית', path: '/' },
            { name: service.title, path },
        ]),
        {
            '@type': 'FAQPage',
            '@id': `${url}#faq`,
            mainEntity: service.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
        },
    ];

    return (
        <div dir="rtl" className="font-primary text-right bg-background text-text overflow-x-hidden">
            <Seo
                title={service.metaTitle}
                description={service.metaDescription}
                path={path}
                graph={graph}
            />
            <Navbar />
            <main className="pt-24">
                <article>
                    {/* Page header */}
                    <header className="bg-background-alt border-b border-secondary/20">
                        <div className="container mx-auto px-6 lg:px-12 py-12 md:py-16 max-w-4xl">
                            <nav aria-label="מיקום באתר" className="mb-8">
                                <ol className="flex flex-wrap items-center gap-2 text-sm text-text-light">
                                    {breadcrumbs.map((crumb, index) => {
                                        const isLast = index === breadcrumbs.length - 1;
                                        return (
                                            <li key={crumb.path} className="flex items-center gap-2">
                                                {isLast ? (
                                                    <span aria-current="page" className="text-primary">
                                                        {crumb.name}
                                                    </span>
                                                ) : (
                                                    <>
                                                        <a
                                                            href={crumb.path}
                                                            className="inline-flex items-center min-h-[44px] hover:text-secondary-strong transition-colors"
                                                        >
                                                            {crumb.name}
                                                        </a>
                                                        <ChevronLeft className="w-4 h-4" aria-hidden />
                                                    </>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ol>
                            </nav>

                            <h1 className="font-secondary text-display text-primary mb-6">{service.title}</h1>
                            <p className="text-lg text-text leading-relaxed mb-8">{service.summary}</p>
                            {facts.length > 0 && (
                                <dl className="flex flex-wrap gap-x-10 gap-y-4 mb-8">
                                    {facts.map((fact) => (
                                        <div key={fact.label}>
                                            <dt className="text-xs tracking-widest uppercase font-medium text-secondary-strong mb-1">
                                                {fact.label}
                                            </dt>
                                            <dd className="text-lg text-primary">{fact.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            )}
                            <CtaButton link={ctaLink} text={service.ctaText} />
                        </div>
                    </header>

                    <div className="container mx-auto px-6 lg:px-12 py-12 md:py-16 max-w-4xl">
                        {/* Description */}
                        <section className="space-y-5 text-text-light leading-relaxed mb-16">
                            <h2 className="font-secondary text-heading text-primary">
                                {service.title} עם רותם יפרח
                            </h2>
                            {service.description.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </section>

                        <Gallery tag={service.imageTag} fallbackTag={service.fallbackImageTag} title={service.title} />

                        {/* Features */}
                        <section className="bg-background-alt p-8 md:p-10 border-t border-b border-secondary/20 mb-16">
                            <h2 className="font-secondary text-heading text-primary text-center mb-10">
                                מה מייחד את השירות
                            </h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                {service.features.map(({ icon: Icon, title, description }) => (
                                    <div key={title} className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-secondary/30">
                                            <Icon className="w-5 h-5 text-secondary-strong" aria-hidden />
                                        </div>
                                        <div>
                                            <h3 className="font-secondary text-lg text-primary mb-1">{title}</h3>
                                            <p className="text-text-light text-sm leading-relaxed">{description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* FAQ */}
                        <section className="mb-16" aria-labelledby="faq-heading">
                            <h2 id="faq-heading" className="font-secondary text-heading text-primary mb-8">
                                שאלות נפוצות על {service.title}
                            </h2>
                            <div className="divide-y divide-border border-t border-b border-border">
                                {service.faqs.map((faq) => (
                                    <div key={faq.q} className="py-6">
                                        <h3 className="font-medium text-primary text-lg mb-2">{faq.q}</h3>
                                        <p className="text-text-light leading-relaxed">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-10 text-center">
                                <CtaButton link={ctaLink} text={service.ctaText} />
                            </div>
                        </section>

                        {/* Other services */}
                        <nav aria-labelledby="more-services-heading">
                            <h2 id="more-services-heading" className="font-secondary text-heading text-primary mb-6">
                                שירותים נוספים
                            </h2>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                {otherServices.map((other) => (
                                    <li key={other.slug}>
                                        <Link
                                            to={servicePath(other.slug)}
                                            className="group flex items-center justify-between gap-3 min-h-[44px] px-5 py-4 bg-white border border-border hover:border-secondary-strong transition-colors duration-300"
                                        >
                                            <span className="text-sm font-medium text-text">{other.title}</span>
                                            <ArrowLeft
                                                className="w-4 h-4 text-secondary-strong transition-transform group-hover:-translate-x-1"
                                                aria-hidden
                                            />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </article>
                <ContactCTA />
            </main>
            <Footer />
        </div>
    );
};

export default ServicePage;
