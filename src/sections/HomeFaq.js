import React from 'react';
import { Link } from 'react-router-dom';
import { HOME_FAQS } from '../config/site';
import { SERVICES, servicePath } from '../data/services';

const HomeFaq = () => (
    <section className="section-luxury bg-white" aria-labelledby="home-faq-heading">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
            <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-4 mb-6">
                    <span className="w-12 h-px bg-secondary"></span>
                    <span className="text-secondary-strong text-xs tracking-widest uppercase font-medium">שאלות ותשובות</span>
                    <span className="w-12 h-px bg-secondary"></span>
                </div>
                <h2 id="home-faq-heading" className="font-secondary text-display text-primary">
                    שאלות נפוצות
                </h2>
            </div>

            <div className="divide-y divide-border border-t border-b border-border">
                {HOME_FAQS.map((faq) => (
                    <div key={faq.q} className="py-6">
                        <h3 className="font-medium text-primary text-lg mb-2">{faq.q}</h3>
                        <p className="text-text-light leading-relaxed">{faq.a}</p>
                        {faq.showServices && (
                            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                                {SERVICES.map((service) => (
                                    <li key={service.slug}>
                                        <Link
                                            to={servicePath(service.slug)}
                                            className="inline-flex items-center min-h-[44px] text-sm text-secondary-strong hover:text-accent underline underline-offset-4 transition-colors"
                                        >
                                            {service.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default HomeFaq;
