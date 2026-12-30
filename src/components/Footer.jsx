import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Award, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/contact';
import { CATEGORIES } from '../data/products';

export default function Footer() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(
    COMPANY_INFO.whatsapp.defaultMessage
  )}`;

  return (
    <footer className="bg-bs-navyDark text-slate-300 pt-14 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Col 1: About */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src={COMPANY_INFO.footerLogoUrl}
                alt={COMPANY_INFO.name}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Founded in 2009 by {COMPANY_INFO.founder}, {COMPANY_INFO.name} ({COMPANY_INFO.shortName}) is an ISO 9001:2015 certified commercial kitchen manufacturer and authorised commercial bakery equipment dealer serving clients from Chennai and Madurai.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-bs-cyan bg-white/5 border border-white/10 px-3 py-1.5 rounded">
              <Award className="w-4 h-4 shrink-0" />
              <span>ISO 9001:2015 Certified</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-bs-cyan transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-bs-cyan transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-bs-cyan transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-bs-cyan transition-colors">
                  Project Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-bs-cyan transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/enquiry" className="hover:text-bs-cyan transition-colors">
                  Enquire Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Product Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Equipment Categories
            </h4>
            <ul className="space-y-2 text-xs">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="hover:text-bs-cyan transition-colors flex items-center justify-between gap-2"
                  >
                    <span>{cat.name}</span>
                    {cat.isDealership && (
                      <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                        Dealer
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Locations & Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Chennai HQ &amp; Madurai Branch
            </h4>

            <div className="text-xs space-y-1">
              <div className="font-bold text-white flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-bs-cyan shrink-0" />
                <span>Chennai HQ &amp; Factory</span>
              </div>
              <p className="text-slate-400 pl-5">
                No. 36, Brahmin Street, Korattur, Chennai – 600 080.
              </p>
              <div className="pl-5 text-slate-300 flex flex-wrap items-center gap-x-2 pt-0.5">
                <Phone className="w-3 h-3 text-bs-cyan" />
                <a href={`tel:${COMPANY_INFO.phones.primaryRaw}`} className="hover:text-bs-cyan">
                  {COMPANY_INFO.phones.primary}
                </a>
                <span>|</span>
                <a href={`tel:${COMPANY_INFO.phones.secondaryRaw}`} className="hover:text-bs-cyan">
                  {COMPANY_INFO.phones.secondary}
                </a>
              </div>
            </div>

            <div className="text-xs space-y-1 pt-3 border-t border-white/10">
              <div className="font-bold text-white flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-bs-cyan shrink-0" />
                <span>Madurai Branch Office</span>
              </div>
              <p className="text-slate-400 pl-5">
                2A, Kandachanendhal, Oomachikulam – Kadachaneanthal Rd, Madurai – 625 107.
              </p>
              <div className="pl-5 text-slate-300 flex items-center gap-2 pt-0.5">
                <Phone className="w-3 h-3 text-bs-cyan" />
                <a href={`tel:${COMPANY_INFO.phones.maduraiRaw}`} className="hover:text-bs-cyan">
                  {COMPANY_INFO.phones.madurai}
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={`mailto:${COMPANY_INFO.emails.primary}`}
                className="inline-flex items-center gap-1.5 text-[11px] bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1.5 rounded text-slate-200 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-bs-cyan" />
                <span>{COMPANY_INFO.emails.primary}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 px-2.5 py-1.5 rounded text-[#4ade80] font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <div>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name} ({COMPANY_INFO.shortName}). All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span>SS 304 Kitchen Manufacturing</span>
            <span>&bull;</span>
            <span>Authorised Bakery Machinery Dealer</span>
            <span>&bull;</span>
            <span>AMC Service Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
