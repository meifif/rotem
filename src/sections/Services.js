import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SERVICE_CATEGORIES, servicePath } from '../data/services';

const Services = () => {
    return (
        <section className="section-luxury bg-background-alt relative">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent"></div>

            <div className="container mx-auto px-6 lg:px-12">
                {/* Section header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <span className="w-12 h-px bg-secondary"></span>
                        <span className="text-secondary-strong text-xs tracking-widest uppercase font-medium">שירותים</span>
                        <span className="w-12 h-px bg-secondary"></span>
                    </div>
                    <h2 className="font-secondary text-display text-primary mb-4">
                        חוויות איפור מותאמות אישית
                    </h2>
                    <p className="text-text-light max-w-2xl mx-auto">
                        כל פרויקט הוא יצירה ייחודית - מאיפור כלות ועד לסדנאות אישיות.
                        בחרי שירות כדי לקרוא עליו בהרחבה.
                    </p>
                </div>

                {/* One group per category; each card links to the service's own page */}
                <div className="space-y-16">
                    {SERVICE_CATEGORIES.map((category) => (
                        <div key={category.id}>
                            <div className="flex items-center gap-4 mb-8">
                                <h3 className="font-secondary text-heading text-primary">{category.title}</h3>
                                <span className="flex-1 h-px bg-secondary/30" aria-hidden></span>
                            </div>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                                {category.services.map(({ slug, icon: Icon, title, short }) => (
                                    <li key={slug}>
                                        <Link
                                            to={servicePath(slug)}
                                            className="group flex h-full flex-col bg-white border border-border p-8 transition-all duration-500 hover:border-secondary-strong hover:shadow-elegant"
                                        >
                                            <Icon
                                                className="w-6 h-6 mb-4 text-secondary-strong transition-transform duration-300 group-hover:scale-110"
                                                aria-hidden
                                            />
                                            <h4 className="font-secondary text-2xl text-primary mb-2">{title}</h4>
                                            <p className="text-text-light text-sm leading-relaxed mb-6">{short}</p>
                                            <span className="mt-auto inline-flex items-center gap-2 text-secondary-strong text-xs tracking-widest uppercase font-medium">
                                                לפרטים נוספים
                                                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" aria-hidden />
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
