import React, { useState } from 'react';
import { X, MessageCircle, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, COMPANY_INFO } from '../data/contact';

export default function GalleryGrid({
  initialCategory = 'all',
  limit,
  showFilters = true,
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [activeItem, setActiveItem] = useState(null);

  const categories = [
    { id: 'all', label: 'All Works' },
    { id: 'Manufacturing', label: 'Manufacturing' },
    { id: 'Product Displays', label: 'Product Displays' },
    { id: 'Commercial Kitchens', label: 'Commercial Kitchens' },
    { id: 'Installations', label: 'Installations' },
    { id: 'Customer Projects', label: 'Customer Projects' },
  ];

  const baseItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const visibleItems = limit ? baseItems.slice(0, limit) : baseItems;

  const getWhatsAppUrl = (title) => {
    const text = `Hello Bluestone Catering and Bakery Equipments, I am interested in a setup similar to your gallery project: "${title}".`;
    return `https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div>
      {showFilters && (
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-bs-border scrollbar-thin">
          {categories.map((cat) => {
            const count =
              cat.id === 'all'
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === cat.id).length;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-bs-navy text-white'
                    : 'bg-white text-bs-textDark hover:bg-bs-greyMuted border border-bs-border'
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {visibleItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveItem(item)}
            className="text-left group bg-white rounded-lg border-2 border-bs-cyan/60 hover:border-bs-cyan overflow-hidden shadow-bs-card hover:shadow-bs-hover transition-all flex flex-col"
          >
            <div className="relative h-56 w-full overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bs-navy/85 via-bs-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4 text-white">
                <div>
                  <span className="text-[10px] font-bold uppercase text-bs-cyan">
                    {item.category}
                  </span>
                  <h4 className="text-xs font-bold line-clamp-1">{item.title}</h4>
                </div>
                <ZoomIn className="w-4 h-4 text-bs-cyan shrink-0" />
              </div>
              <span className="absolute top-2.5 left-2.5 bg-bs-navy/90 text-white text-[10px] font-bold px-2.5 py-0.5 rounded">
                {item.category}
              </span>
            </div>
            <div className="p-4 flex-grow flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-bs-blue uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold text-bs-navy mt-1 line-clamp-1 group-hover:text-bs-cyan transition-colors">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs text-bs-textSecondary mt-2 line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-bs-navy text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-bs-cyan">
                  {activeItem.category}
                </span>
                <h3 className="text-sm sm:text-base font-bold">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="text-slate-300 hover:text-white p-1.5 rounded-md hover:bg-white/10 transition-colors"
                aria-label="Close Gallery Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-black p-4 flex items-center justify-center max-h-[68vh]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[62vh] max-w-full object-contain"
              />
            </div>

            <div className="p-4 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
              <p className="text-bs-textSecondary leading-relaxed">{activeItem.description}</p>
              <a
                href={getWhatsAppUrl(activeItem.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold px-4 py-2.5 rounded-md shrink-0 shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire About Similar Setup</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
