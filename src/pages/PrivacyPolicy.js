import React from 'react';
import Navbar from '../sections/Navbar';
import Footer from '../sections/Footer';
import Seo from '../components/Seo';
import { BUSINESS } from '../config/site';

const linkClass = 'text-secondary-strong hover:text-accent underline underline-offset-4 transition-colors';

const PrivacyPolicy = () => (
    <div dir="rtl" className="font-primary text-right bg-background text-text overflow-x-hidden">
        <Seo
            title="מדיניות פרטיות | רותם יפרח - אמנית איפור"
            description="מדיניות הפרטיות של אתר רותם יפרח: איזה מידע נאסף באתר, באילו שירותי צד שלישי נעשה שימוש, וכיצד ניתן לפנות בנושא."
            path="/privacy"
        />
        <Navbar />
        <main className="pt-24">
            <div className="container mx-auto px-6 lg:px-12 py-12 md:py-16 max-w-3xl">
                <h1 className="font-secondary text-display text-primary mb-8">מדיניות פרטיות</h1>
                <div className="space-y-8 text-text-light leading-relaxed">
                    <p>
                        אתר זה מופעל על ידי {BUSINESS.shortName}, {BUSINESS.street}, {BUSINESS.city}.
                        המסמך מסביר איזה מידע נאסף בעת השימוש באתר ולאילו מטרות.
                    </p>

                    <section>
                        <h2 className="font-secondary text-heading text-primary mb-3">מידע שנמסר ביוזמתך</h2>
                        <p>
                            כשאת פונה אליי בוואטסאפ, בטלפון או בדוא"ל, אני מקבלת את הפרטים שבחרת למסור
                            (כגון שם, מספר טלפון ותוכן הפנייה). הפרטים משמשים אך ורק למענה לפנייה ולתיאום השירות.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-secondary text-heading text-primary mb-3">מידע שנאסף אוטומטית</h2>
                        <p className="mb-3">האתר משתמש בשירותי צד שלישי, שעשויים להשתמש בעוגיות (cookies) ובטכנולוגיות דומות:</p>
                        <ul className="list-disc list-inside space-y-2 pr-4">
                            <li>Google Analytics - נתונים סטטיסטיים על השימוש באתר, לצורך שיפורו.</li>
                            <li>Meta Pixel - מדידה של פעילות באתר לצורכי פרסום בפייסבוק ובאינסטגרם.</li>
                            <li>תוכן מוטמע מאינסטגרם, גופנים של Google, ותמונות המאוחסנות ב-Cloudinary.</li>
                            <li>תוסף נגישות המופעל באמצעות קוד של צד שלישי.</li>
                        </ul>
                        <p className="mt-3">
                            ניתן לחסום או למחוק עוגיות דרך הגדרות הדפדפן. חסימה כזו לא תפגע ביכולת לגלוש באתר.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-secondary text-heading text-primary mb-3">העברת מידע</h2>
                        <p>
                            איני מוכרת ואיני מעבירה מידע אישי לצדדים שלישיים, מלבד ספקי השירות המפורטים למעלה
                            או כאשר הדבר נדרש על פי דין.
                        </p>
                    </section>

                    <section>
                        <h2 className="font-secondary text-heading text-primary mb-3">פנייה בנושא פרטיות</h2>
                        <p>
                            לעיון, לתיקון או למחיקה של מידע שמסרת, או לכל שאלה בנושא פרטיות, ניתן לפנות בטלפון{' '}
                            <a href={`tel:${BUSINESS.phoneIntl}`} className={linkClass}>{BUSINESS.phoneDisplay}</a>
                            {' '}או בדוא"ל{' '}
                            <a href={`mailto:${BUSINESS.email}`} className={linkClass}>{BUSINESS.email}</a>.
                        </p>
                    </section>
                </div>
            </div>
        </main>
        <Footer />
    </div>
);

export default PrivacyPolicy;
