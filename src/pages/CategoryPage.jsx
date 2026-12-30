import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { Search, X, MessageCircle, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { getCategoryBySlug, getProductsByCategoryId, CATEGORIES } from '../data/products';
import { COMPANY_INFO } from '../data/contact';
import ProductGrid from '../components/ProductGrid';
import SocialConnectSection from '../components/SocialConnectSection';

export default function CategoryPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const subParam = searchParams.get('sub') || 'all';

  const category = getCategoryBySlug(slug);
  const [activeSub, setActiveSub] = useState(subParam);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setActiveSub(subParam);
    setSearchQuery('');
  }, [slug, subParam]);

  const rawProducts = useMemo(() => {
    if (!category) return [];
    return getProductsByCategoryId(category.id);
  }, [category]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rawProducts.filter((p) => {
      const matchSub = activeSub === 'all' || p.subProductName === activeSub;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.shortDesc && p.shortDesc.toLowerCase().includes(q)) ||
        (p.subProductName && p.subProductName.toLowerCase().includes(q));
      return matchSub && matchQuery;
    });
  }, [rawProducts, activeSub, searchQuery]);

  if (!category) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-bs-navy">Category Not Found</h1>
        <p className="text-sm text-bs-textSecondary max-w-md">
          The equipment category you requested could not be found. Please choose from our active categories below.
        </p>
        <Link
          to="/products"
          className="bg-bs-navy hover:bg-bs-cyan text-white text-sm font-bold px-5 py-2.5 rounded transition-colors"
        >
          Browse All Equipment
        </Link>
      </div>
    );
  }

  const handleSubChange = (subName) => {
    setActiveSub(subName);
    if (subName === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ sub: subName });
    }
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(
    `Hello Bluestone Catering and Bakery Equipments, I would like pricing and specifications for ${category.name}.`
  )}`;

  return (
    <div>
      {/* Category Banner */}
      <section
        className="relative h-56 sm:h-72 bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{ backgroundImage: `url('${category.bannerImage}')` }}
      >
        <div className="absolute inset-0 bg-bs-navy/80 backdrop-blur-[1px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-bs-cyan/40 text-bs-cyan text-[11px] font-bold uppercase tracking-wider mb-3">
            <span>{category.badgeText}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
            {category.bannerTitle || category.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl mx-auto leading-relaxed">
            {category.description}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-14 bg-white min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Dealership or In-House Notice */}
          {category.isDealership ? (
            <div className="mb-8 p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                <strong>Authorised Dealership Equipment:</strong> Commercial deck ovens, spiral mixers, planetary mixers, bread slicers, and dough sheeters are supplied by {COMPANY_INFO.name} through authorised dealership arrangements and are not manufactured in-house. Full installation and servicing support is provided by our technical team.
              </div>
            </div>
          ) : (
            <div className="mb-8 p-4 rounded-xl bg-bs-cyanLight/60 border border-bs-cyan/30 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-bs-blue shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-bs-navy leading-relaxed">
                <strong>In-House Fabricated Equipment:</strong> Built at our Chennai manufacturing facility using commercial food-grade stainless steel with custom dimension support.
              </div>
            </div>
          )}

          {/* Sub-product Filter Pills */}
          {category.subProducts && category.subProducts.length > 0 && (
            <div className="mb-7 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleSubChange('all')}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                  activeSub === 'all'
                    ? 'bg-bs-navy text-white border-bs-navy'
                    : 'bg-white text-bs-navy border-bs-border hover:border-bs-cyan'
                }`}
              >
                All Models ({rawProducts.length})
              </button>

              {category.subProducts.map((sub) => {
                const count = rawProducts.filter((p) => p.subProductName === sub.name).length;
                const isSelected = activeSub === sub.name;
                return (
                  <button
                    key={sub.name}
                    type="button"
                    onClick={() => handleSubChange(sub.name)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                      isSelected
                        ? 'bg-bs-cyan text-white border-bs-cyan'
                        : 'bg-white text-bs-navy border-bs-border hover:border-bs-cyan'
                    }`}
                  >
                    {sub.name} ({count})
                  </button>
                );
              })}
            </div>
          )}

          {/* Search & Count */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-5 mb-7 border-b border-bs-border">
            <div className="text-xs sm:text-sm text-bs-textSecondary">
              Showing <strong className="text-bs-navy">{filteredProducts.length}</strong> models in{' '}
              <strong className="text-bs-blue">{category.name}</strong>
              {activeSub !== 'all' && (
                <>
                  {' '}
                  &bull; <span className="text-bs-cyan font-semibold">{activeSub}</span>
                </>
              )}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Filter ${category.name}...`}
                className="w-full pl-9 pr-8 py-2 text-xs border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-bs-navy"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <ProductGrid products={filteredProducts} />

          {/* Custom Quote Strip */}
          <div className="mt-12 p-6 sm:p-8 rounded-xl bg-bs-greyLight border border-bs-border flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan mb-1">
                Need Custom Sizing or Bulk Pricing?
              </div>
              <h3 className="text-lg font-extrabold text-bs-navy">
                Request Specifications &amp; Quote for {category.name}
              </h3>
              <p className="text-xs sm:text-sm text-bs-textSecondary mt-1">
                Share your kitchen dimensions or outlet list with our engineering desk in Chennai or Madurai.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 bg-bs-navy hover:bg-bs-blue text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                <span>Formal RFQ</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Explore Other Categories */}
          <div className="mt-12 pt-8 border-t border-bs-border">
            <h3 className="text-sm font-bold text-bs-navy uppercase tracking-wider mb-4">
              Explore Other Equipment Categories
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {CATEGORIES.filter((c) => c.id !== category.id).map((other) => (
                <Link
                  key={other.id}
                  to={`/category/${other.slug}`}
                  className="px-4 py-2 rounded-lg bg-white border border-bs-border hover:border-bs-cyan text-xs font-bold text-bs-navy hover:text-bs-cyan transition-colors"
                >
                  {other.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SocialConnectSection />
    </div>
  );
}
