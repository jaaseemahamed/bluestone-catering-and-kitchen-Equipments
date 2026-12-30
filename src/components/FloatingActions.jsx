import React from 'react';
import { COMPANY_INFO } from '../data/contact';
import phoneIcon from '../assets/phone-out-svgrepo-com.svg';
import whatsappIcon from '../assets/whatsapp-svgrepo-com-1.svg';

export default function FloatingActions() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(
    COMPANY_INFO.whatsapp.defaultMessage
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-3">
      <a
        href={`tel:${COMPANY_INFO.phones.secondaryRaw}`}
        className="w-12 h-12 rounded-full bg-bs-cyan hover:bg-bs-cyanHover text-white shadow-[0_3px_10px_rgba(0,187,212,0.28)] hover:shadow-[0_5px_18px_rgba(0,187,212,0.55)] focus-visible:shadow-[0_0_0_4px_rgba(0,187,212,0.24),0_5px_18px_rgba(0,187,212,0.55)] flex items-center justify-center transition-all duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BBD4]"
        title={`Call ${COMPANY_INFO.phones.secondary}`}
        aria-label={`Call ${COMPANY_INFO.name}`}
      >
        <img
          src={phoneIcon}
          alt=""
          aria-hidden="true"
          className="w-7 h-7 object-contain"
        />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-12 h-12 rounded-full bg-[#1FAF5B] hover:bg-[#179B50] text-white shadow-[0_4px_14px_rgba(37,211,102,0.38)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.6)] focus-visible:shadow-[0_0_0_4px_rgba(37,211,102,0.24),0_6px_20px_rgba(37,211,102,0.6)] flex items-center justify-center transition-all duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        title="Chat with Bluestone on WhatsApp"
        aria-label="WhatsApp Enquiry"
      >
        <img
          src={whatsappIcon}
          alt=""
          aria-hidden="true"
          className="w-7 h-7 object-contain"
        />
      </a>
    </div>
  );
}
