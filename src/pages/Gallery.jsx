import React from 'react';
import GalleryGrid from '../components/GalleryGrid';
import SocialConnectSection from '../components/SocialConnectSection';
import { COMPANY_INFO } from '../data/contact';

export default function Gallery() {
  return (
    <div>
      {/* Banner */}
      <section
        className="relative h-56 sm:h-72 bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://www.bluestonecateringequipments.com/wp-content/uploads/2026/01/Bluestone-Counter-Display-4.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-bs-navy/75" />
        <div className="relative z-10 text-center px-4">
          <div className="text-xs font-bold uppercase tracking-widest text-bs-cyan mb-2">
            Workmanship &amp; Installations
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Project Gallery
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-2 max-w-2xl mx-auto">
            Factory fabrication, product displays, commercial kitchens, installations, and completed client projects by {COMPANY_INFO.name}.
          </p>
        </div>
      </section>

      {/* Gallery Grid with Category Filters */}
      <section className="py-12 sm:py-16 bg-white min-h-[65vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryGrid showFilters={true} />
        </div>
      </section>

      <SocialConnectSection />
    </div>
  );
}
