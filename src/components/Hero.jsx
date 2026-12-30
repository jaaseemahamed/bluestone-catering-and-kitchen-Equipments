import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_SLIDES } from '../data/products';
import { COMPANY_INFO } from '../data/contact';

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = HERO_SLIDES.length;

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Automatic playback every 3000ms; pauses on hover and resets when slide changes manually
  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(goNext, 3000);
    return () => clearInterval(timer);
  }, [isPaused, currentIndex, goNext]);

  const activeSlide = HERO_SLIDES[currentIndex];
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(
    COMPANY_INFO.whatsapp.defaultMessage
  )}`;

  return (
    <section
      className="relative w-full h-[420px] sm:h-[500px] lg:h-[560px] bg-bs-navy overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured Bluestone Catering and Bakery Equipments"
    >
      {/* Crossfade Slide Images */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071021]/90 via-[#0B1933]/70 to-[#0B1933]/30" />
        </div>
      ))}

      {/* Slide Content Overlay */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl text-white">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bs-cyan/20 border border-bs-cyan/50 text-bs-cyan text-xs font-bold uppercase tracking-wider mb-4">
            <span>{activeSlide.badge}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4">
            {activeSlide.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-7 max-w-xl">
            {activeSlide.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={activeSlide.ctaTo}
              className="inline-flex items-center gap-2 bg-bs-cyan hover:bg-bs-cyanHover text-bs-navy font-bold text-sm px-6 py-3 rounded transition-colors shadow-md"
            >
              <span>{activeSlide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm px-5 py-3 rounded backdrop-blur-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Quote</span>
            </a>
          </div>
        </div>
      </div>

      {/* Previous & Next Controls */}
      <button
        type="button"
        onClick={goPrev}
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/40 hover:bg-bs-cyan text-white hover:text-bs-navy flex items-center justify-center transition-colors border border-white/20"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={goNext}
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/40 hover:bg-bs-cyan text-white hover:text-bs-navy flex items-center justify-center transition-colors border border-white/20"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Navigation Indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? 'w-8 bg-bs-cyan'
                : 'w-2.5 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
