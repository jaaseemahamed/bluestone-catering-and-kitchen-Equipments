import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Store,
  Snowflake,
  Table,
  Cake,
  ShoppingBag,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { COMPANY_INFO } from '../data/contact';

const CATEGORY_ICONS = {
  'display-counter': Store,
  'reach-in-refrigerators': Snowflake,
  'refrigerated-undercounters': Table,
  'bakery-equipments': Cake,
  'cash-and-delivery': ShoppingBag,
  'kitchen-equipments': Flame,
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopMegaOpen, setDesktopMegaOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setDesktopMegaOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  // Close desktop mega menu on outside click
  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDesktopMegaOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isProductsActive =
    location.pathname.startsWith('/products') ||
    location.pathname.startsWith('/category') ||
    location.pathname.startsWith('/product');

  const goTo = (path) => {
    setDesktopMegaOpen(false);
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white border-b border-slate-100 transition-shadow duration-200 ${
        isScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="w-full pl-4 pr-4 sm:pl-6 xl:pl-[54px] 2xl:pr-2">
        <div className="flex items-center justify-between h-16 sm:h-20 xl:h-[120px] gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3 xl:gap-[15px] shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bs-cyan"
            aria-label="Bluestone Catering and Bakery Equipments home"
          >
            <img
              src={COMPANY_INFO.logoUrl}
              alt={COMPANY_INFO.name}
              className="h-14 sm:h-16 xl:h-20 w-auto max-w-[220px] xl:max-w-[260px] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-7 2xl:gap-12 ml-auto xl:mr-8 2xl:mr-12">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-base xl:text-[26px] font-semibold whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bs-cyan ${
                  isActive ? 'text-bs-cyan font-bold' : 'text-bs-navy hover:text-bs-cyan'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-base xl:text-[26px] font-semibold whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bs-cyan ${
                  isActive ? 'text-bs-cyan font-bold' : 'text-bs-navy hover:text-bs-cyan'
                }`
              }
            >
              About Us
            </NavLink>

            {/* Products Mega Menu Trigger */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDesktopMegaOpen(true)}
              onMouseLeave={() => setDesktopMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDesktopMegaOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 py-2 text-base xl:text-[26px] font-semibold whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bs-cyan ${
                  isProductsActive || desktopMegaOpen
                    ? 'text-bs-cyan font-bold'
                    : 'text-bs-navy hover:text-bs-cyan'
                }`}
                aria-expanded={desktopMegaOpen}
                aria-haspopup="true"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    desktopMegaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Mega Menu Panel */}
              {desktopMegaOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-[min(94vw,1080px)] pt-2 z-50 pointer-events-auto">
                  <div className="bg-white rounded-xl shadow-bs-dropdown border border-bs-border border-t-4 border-t-bs-cyan overflow-hidden">
                    <div className="grid grid-cols-3 gap-6 p-6 bg-white">
                      {CATEGORIES.map((cat) => {
                        const Icon = CATEGORY_ICONS[cat.id] || Store;
                        return (
                          <div
                            key={cat.id}
                            className="p-3.5 rounded-lg border border-slate-100 hover:border-bs-cyan/50 hover:bg-bs-greyLight/60 transition-all"
                          >
                            <button
                              type="button"
                              onClick={() => goTo(`/category/${cat.slug}`)}
                              className="w-full flex items-center justify-between text-left group/cat mb-2.5"
                            >
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-md bg-bs-cyanLight text-bs-blue flex items-center justify-center shrink-0">
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-bs-navy group-hover/cat:text-bs-cyan transition-colors">
                                    {cat.name}
                                  </div>
                                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                    {cat.isDealership ? 'Authorised Dealership' : 'SS 304 In-House'}
                                  </div>
                                </div>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover/cat:text-bs-cyan group-hover/cat:translate-x-0.5 transition-all" />
                            </button>

                            <ul className="space-y-1 pl-10 border-t border-slate-100 pt-2">
                              {cat.subProducts.map((sub) => (
                                <li key={sub.name}>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      goTo(
                                        `/category/${cat.slug}?sub=${encodeURIComponent(sub.name)}`
                                      )
                                    }
                                    className="text-xs text-bs-textSecondary hover:text-bs-cyan font-medium text-left transition-colors block w-full py-0.5"
                                  >
                                    {sub.name}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>

                    <div className="bg-bs-greyLight px-6 py-3 border-t border-bs-border flex items-center justify-between">
                      <span className="text-xs text-bs-textSecondary">
                        Need custom sizes or turnkey commercial kitchen planning?
                      </span>
                      <div className="flex items-center gap-4">
                        <Link
                          to="/products"
                          onClick={() => setDesktopMegaOpen(false)}
                          className="text-xs font-bold text-bs-blue hover:text-bs-cyan inline-flex items-center gap-1"
                        >
                          <span>View Complete Equipment Catalogue</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                `text-base xl:text-[26px] font-semibold whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bs-cyan ${
                  isActive ? 'text-bs-cyan font-bold' : 'text-bs-navy hover:text-bs-cyan'
                }`
              }
            >
              Gallery
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-base xl:text-[26px] font-semibold whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bs-cyan ${
                  isActive ? 'text-bs-cyan font-bold' : 'text-bs-navy hover:text-bs-cyan'
                }`
              }
            >
              Contact Us
            </NavLink>
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              to="/enquiry"
              className="bg-bs-cyan hover:bg-bs-cyanHover text-white font-semibold text-base xl:text-[26px] whitespace-nowrap px-5 xl:px-[18px] py-3 xl:py-5 rounded-sm transition-colors shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bs-cyan"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md text-bs-navy hover:bg-bs-greyLight transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-bs-cyan" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="lg:hidden bg-white border-t border-bs-border px-4 py-4 space-y-2 shadow-xl max-h-[80vh] overflow-y-auto">
          <Link
            to="/"
            className="block px-3 py-2.5 rounded-md text-sm font-semibold text-bs-navy hover:bg-bs-greyLight"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="block px-3 py-2.5 rounded-md text-sm font-semibold text-bs-navy hover:bg-bs-greyLight"
          >
            About Us
          </Link>

          {/* Mobile Products Accordion */}
          <div className="border border-bs-border rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileProductsOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2.5 bg-bs-greyLight text-sm font-bold text-bs-navy"
            >
              <span>Products</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileProductsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {mobileProductsOpen && (
              <div className="p-2 bg-white space-y-1 border-t border-bs-border">
                <Link
                  to="/products"
                  className="block px-3 py-2 text-xs font-bold text-bs-blue hover:bg-bs-greyLight rounded"
                >
                  All Equipment Catalogue
                </Link>
                {CATEGORIES.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.id] || Store;
                  const isExpanded = expandedMobileCat === cat.id;
                  return (
                    <div key={cat.id} className="border-t border-slate-100 pt-1">
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => goTo(`/category/${cat.slug}`)}
                          className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-bs-navy hover:text-bs-cyan text-left flex-1"
                        >
                          <Icon className="w-3.5 h-3.5 text-bs-cyan" />
                          <span>{cat.name}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileCat(isExpanded ? null : cat.id)
                          }
                          className="p-2 text-slate-400 hover:text-bs-navy"
                          aria-label={`Toggle ${cat.name} sub-products`}
                        >
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                      {isExpanded && (
                        <div className="pl-8 pr-2 pb-2 space-y-1">
                          {cat.subProducts.map((sub) => (
                            <button
                              key={sub.name}
                              type="button"
                              onClick={() =>
                                goTo(
                                  `/category/${cat.slug}?sub=${encodeURIComponent(sub.name)}`
                                )
                              }
                              className="block w-full text-left py-1 text-xs text-bs-textSecondary hover:text-bs-cyan"
                            >
                              {sub.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            to="/gallery"
            className="block px-3 py-2.5 rounded-md text-sm font-semibold text-bs-navy hover:bg-bs-greyLight"
          >
            Gallery
          </Link>
          <Link
            to="/contact"
            className="block px-3 py-2.5 rounded-md text-sm font-semibold text-bs-navy hover:bg-bs-greyLight"
          >
            Contact Us
          </Link>

          <div className="pt-2">
            <Link
              to="/enquiry"
              className="block w-full text-center bg-bs-cyan hover:bg-bs-cyanHover text-white font-bold text-sm py-3 rounded transition-colors"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
