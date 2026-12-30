import React from 'react';
import ContactSection from '../components/ContactSection';
import SocialConnectSection from '../components/SocialConnectSection';
import { COMPANY_INFO } from '../data/contact';

export default function Contact() {
  return (
    <div>
      {/* Banner */}
      <section
        className="relative h-52 sm:h-64 bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-bs-navy/80" />
        <div className="relative z-10 text-center px-4">
          <div className="text-xs font-bold uppercase tracking-widest text-bs-cyan mb-2">
            Chennai HQ &amp; Madurai Branch
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Contact Us
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-2 max-w-2xl mx-auto">
            Connect with {COMPANY_INFO.name} for commercial equipment quotes, custom fabrication, or service support.
          </p>
        </div>
      </section>

      <ContactSection />
      <SocialConnectSection />
    </div>
  );
}
