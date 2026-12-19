import React from 'react';
import { useLocation } from 'react-router-dom';
import WhatsAppIcon from '../utile/WhatsAppIcon';
import { BUSINESS } from '../config/site';
import { getServiceBySlug, serviceWhatsappUrl } from '../data/services';

const FloatingContactButton = () => {
    const { pathname } = useLocation();
    const slug = pathname.match(/^\/services\/([^/]+)/)?.[1];
    const service = slug ? getServiceBySlug(slug) : null;

    return (
        <a
            href={service ? serviceWhatsappUrl(service) : BUSINESS.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="fixed bottom-3 right-3 md:bottom-24 md:right-8 z-50 flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-secondary-strong text-white shadow-lg
                hover:bg-accent transition-all duration-300 transform hover:scale-110 opacity-90 hover:opacity-100 hover:shadow-gold"
            aria-label="צרי קשר בוואטסאפ"
        >
            <WhatsAppIcon size={24} />
        </a>
    );
};

export default FloatingContactButton;
