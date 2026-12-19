import React from 'react';
import { useCloudinaryTaggedImages } from '../hooks/useCloudinaryTaggedImages';
import { cloudinarySrcSet } from '../config/imageSource';

const About = () => {
    const profileImages = useCloudinaryTaggedImages('profile', []);
    const rotemSrc = profileImages[0];

    return (
        <section className="section-luxury bg-white relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-background-alt/30"></div>
            <div className="absolute top-20 left-20 w-32 h-32 border border-secondary/10 rounded-full"></div>
            <div className="absolute bottom-20 right-20 w-48 h-48 border border-secondary/10 rounded-full"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    {/* Image side */}
                    <div className="lg:w-1/2 relative">
                        <div className="relative">
                            {/* Decorative frame */}
                            <div className="absolute -top-4 -right-4 w-full h-full border border-secondary/30"></div>

                            {/* Main image */}
                            <div className="relative overflow-hidden">
                                {rotemSrc ? (
                                    <img
                                        src={rotemSrc}
                                        srcSet={cloudinarySrcSet(rotemSrc, [700, 1400])}
                                        sizes="(min-width: 1024px) 50vw, 100vw"
                                        alt="רותם יפרח - אמנית איפור"
                                        loading="lazy"
                                        width={672}
                                        height={1008}
                                        className="w-full aspect-[3/4] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                                    />
                                ) : (
                                    <div
                                        className="w-full aspect-[3/4] bg-background-alt animate-pulse"
                                        aria-hidden
                                    />
                                )}
                                {/* Subtle overlay */}
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent pointer-events-none"></div>
                            </div>

                            {/* Experience badge */}
                            <div
                                className="absolute -bottom-6 -left-6 bg-secondary-strong text-white px-8 py-6 text-center shadow-gold">
                                <span className="block font-secondary text-4xl font-medium">10+</span>
                                <span className="text-xs tracking-widest uppercase">שנות ניסיון</span>
                            </div>
                        </div>
                    </div>

                    {/* Content side */}
                    <div className="lg:w-1/2">
                        {/* Section label */}
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-12 h-px bg-secondary"></span>
                            <span className="text-secondary-strong text-xs tracking-widest uppercase font-medium">אודות</span>
                        </div>

                        {/* Heading */}
                        <h2 className="font-secondary text-display text-primary mb-8">
                            רותם יפרח
                        </h2>

                        {/* Description */}
                        <div className="space-y-6 text-text-light leading-relaxed">
                            <p className="text-lg">
                                שלום, אני רותם יפרח - אמנית איפור מקצועית עם למעלה מעשר שנות ניסיון,
                                בוגרת ירין שחף ורוית אסף.
                            </p>
                            <p>
                                איפור עבורי הוא אומנות דקדקנית שמשלבת טכניקה מדויקת, חזון אסתטי ותשומת לב לפרטים הקטנים.
                                אין שתי נשים זהות, ואין שני איפורים זהים - כל פגישה היא יצירה חדשה,
                                מותאמת במיוחד למבנה הפנים, גוון העור והאישיות הייחודית שלך.
                            </p>
                            <p>
                                אני עובדת עם מוצרי הקוסמטיקה המובחרים, ומשקיעה זמן רב בהכנה לקראת כל אירוע חשוב.
                                הפגישות שלי לא ממהרות - אני מקדישה לכל לקוחה את מלוא תשומת הלב,
                                כדי שהתוצאה תהיה איפור שמחזיק מעמד, נראה טבעי, ומשקף בדיוק מי את.
                            </p>
                        </div>

                        {/* Quote */}
                        <blockquote className="mt-10 pr-6 border-r-2 border-secondary">
                            <p className="font-secondary text-xl md:text-2xl text-primary italic">
                                "פרטים קטנים שעושים את ההבדל"
                            </p>
                        </blockquote>

                        {/* Credentials */}
                        <div className="mt-10 flex flex-wrap gap-6">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-secondary"></div>
                                <span className="text-sm text-text-light">בוגרת ירין שחף</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-secondary"></div>
                                <span className="text-sm text-text-light">בוגרת רוית אסף</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-secondary"></div>
                                <span className="text-sm text-text-light">מומחית איפור כלות</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
