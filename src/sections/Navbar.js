import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ChevronDown, Menu, X} from 'lucide-react';
import {SERVICE_CATEGORIES, servicePath} from '../data/services';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        {href: '/#home', label: 'בית'},
        {href: '/#about', label: 'אודות'},
        {href: '/#services', label: 'שירותים', submenu: SERVICE_CATEGORIES},
        {href: '/#brands', label: 'לקנות איתי'},
        {href: '/#testimonials', label: 'ביקורות'},
        {to: '/portfolio', label: 'תיק עבודות'},
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                isScrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-elegant py-4'
                    : 'bg-transparent py-6'
            }`}
        >
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <a href="/#home" className="relative group">
                        <span
                            className={`font-secondary text-2xl md:text-3xl font-medium tracking-wide transition-colors duration-300 ${
                                isScrolled ? 'text-primary' : 'text-primary'
                            }`}>
                            רותם יפרח
                        </span>
                        <span
                            className="block h-0.5 w-0 group-hover:w-full bg-secondary transition-all duration-300"></span>
                    </a>

                    {/* Desktop Navigation */}
                    <ul className="hidden md:flex items-center gap-10">
                        {navLinks.map((link, index) => (
                            <li key={index} className={link.submenu ? 'relative group/services' : undefined}>
                                {link.to ? (
                                    <Link
                                        to={link.to}
                                        className={`relative font-primary text-sm tracking-luxury uppercase transition-colors duration-300 group ${
                                            isScrolled ? 'text-text hover:text-secondary-strong' : 'text-text hover:text-secondary-strong'
                                        }`}
                                    >
                                        {link.label}
                                        <span
                                            className="absolute -bottom-1 left-0 w-0 h-px bg-secondary transition-all duration-300 group-hover:w-full"></span>
                                    </Link>
                                ) : (
                                    <a
                                        href={link.href}
                                        className={`relative font-primary text-sm tracking-luxury uppercase transition-colors duration-300 group ${
                                            isScrolled ? 'text-text hover:text-secondary-strong' : 'text-text hover:text-secondary-strong'
                                        }`}
                                    >
                                        {link.label}
                                        {link.submenu && (
                                            <ChevronDown
                                                className="inline-block w-3.5 h-3.5 mr-1 transition-transform duration-300 group-hover/services:rotate-180 group-focus-within/services:rotate-180"
                                                aria-hidden
                                            />
                                        )}
                                        <span
                                            className="absolute -bottom-1 left-0 w-0 h-px bg-secondary transition-all duration-300 group-hover:w-full"></span>
                                    </a>
                                )}
                                {link.submenu && (
                                    <div
                                        className="absolute top-full right-1/2 translate-x-1/2 pt-4 invisible opacity-0 transition-all duration-300 group-hover/services:visible group-hover/services:opacity-100 group-focus-within/services:visible group-focus-within/services:opacity-100"
                                    >
                                        <div className="flex gap-2 bg-white border border-border shadow-elegant p-4">
                                            {link.submenu.map((category) => (
                                                <div key={category.id} className="w-56">
                                                    <p
                                                        id={`nav-services-${category.id}`}
                                                        className="px-3 pb-2 mb-1 border-b border-border text-xs tracking-widest uppercase font-medium text-secondary-strong"
                                                    >
                                                        {category.title}
                                                    </p>
                                                    <ul aria-labelledby={`nav-services-${category.id}`}>
                                                        {category.services.map((service) => (
                                                            <li key={service.slug}>
                                                                <Link
                                                                    to={servicePath(service.slug)}
                                                                    // Drop focus so the menu closes after choosing a service.
                                                                    onClick={(e) => e.currentTarget.blur()}
                                                                    className="flex items-center min-h-[44px] px-3 text-sm text-text hover:text-secondary-strong hover:bg-background-alt focus-visible:bg-background-alt transition-colors duration-300"
                                                                >
                                                                    {service.navTitle}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>

                    {/* CTA Button */}
                    <a
                        href="https://wa.link/u26l5v"
                        target="_blank"
                        rel="noreferrer"
                        className="hidden md:inline-flex items-center px-6 py-2.5 bg-secondary-strong text-white text-xs tracking-widest uppercase font-medium hover:bg-accent transition-all duration-300 hover:shadow-gold"
                    >
                        צרי קשר
                    </a>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-primary hover:text-secondary-strong transition-colors"
                        aria-label={isMobileMenuOpen ? 'סגירת תפריט' : 'פתיחת תפריט'}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
                    </button>
                </div>

                {/* Mobile Navigation */}
                <div className={`md:hidden overflow-hidden transition-all duration-500 ${
                    isMobileMenuOpen ? 'max-h-[80vh] overflow-y-auto opacity-100 mt-6' : 'max-h-0 opacity-0'
                }`}>
                    <div className="bg-white/95 backdrop-blur-md border-t border-border py-6">
                        <ul className="flex flex-col items-center gap-6">
                            {navLinks.map((link, index) => (
                                <li key={index} className="text-center">
                                    {link.submenu ? (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                                                aria-expanded={isMobileServicesOpen}
                                                aria-controls="mobile-services-menu"
                                                className="inline-flex items-center justify-center gap-1 min-h-[44px] px-4 font-primary text-sm tracking-luxury uppercase text-text hover:text-secondary-strong transition-colors duration-300"
                                            >
                                                {link.label}
                                                <ChevronDown
                                                    className={`w-4 h-4 transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180' : ''}`}
                                                    aria-hidden
                                                />
                                            </button>
                                            <div
                                                id="mobile-services-menu"
                                                hidden={!isMobileServicesOpen}
                                                className="mt-2 border-t border-b border-border py-4 space-y-4"
                                            >
                                                {link.submenu.map((category) => (
                                                    <div key={category.id}>
                                                        <p
                                                            id={`mobile-services-${category.id}`}
                                                            className="text-xs tracking-widest uppercase font-medium text-secondary-strong mb-1"
                                                        >
                                                            {category.title}
                                                        </p>
                                                        <ul aria-labelledby={`mobile-services-${category.id}`}>
                                                            {category.services.map((service) => (
                                                                <li key={service.slug}>
                                                                    <Link
                                                                        to={servicePath(service.slug)}
                                                                        onClick={() => {
                                                                            setIsMobileMenuOpen(false);
                                                                            setIsMobileServicesOpen(false);
                                                                        }}
                                                                        className="inline-flex items-center justify-center min-h-[44px] px-4 text-sm text-text-light hover:text-secondary-strong transition-colors duration-300"
                                                                    >
                                                                        {service.navTitle}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    ) : link.to ? (
                                        <Link
                                            to={link.to}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="font-primary text-sm tracking-luxury uppercase text-text hover:text-secondary-strong transition-colors duration-300"
                                        >
                                            {link.label}
                                        </Link>
                                    ) : (
                                        <a
                                            href={link.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="font-primary text-sm tracking-luxury uppercase text-text hover:text-secondary-strong transition-colors duration-300"
                                        >
                                            {link.label}
                                        </a>
                                    )}
                                </li>
                            ))}
                            <li className="pt-4">
                                <a
                                    href="https://wa.link/u26l5v"
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="inline-flex items-center px-8 py-3 bg-secondary-strong text-white text-xs tracking-widest uppercase font-medium hover:bg-accent transition-all duration-300"
                                >
                                    צרי קשר
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
