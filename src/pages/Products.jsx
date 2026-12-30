import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight, Filter } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductGrid from '../components/ProductGrid';
import SocialConnectSection from '../components/SocialConnectSection';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [originFilter, setOriginFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === 'all' || p.categoryId === selectedCategory;
      const matchOrigin =
        originFilter === 'all' ||
        (originFilter === 'inhouse' && !p.isDealership) ||
        (originFilter === 'dealership' && p.isDealership);
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        (p.subProductName && p.subProductName.toLowerCase().includes(q)) ||
        (p.shortDesc && p.shortDesc.toLowerCase().includes(q));
      return matchCat && matchOrigin && matchSearch;
    });
  }, [selectedCategory, originFilter, searchQuery]);

  return (
    <div>
      {/* Banner */}
      <section
        className="relative h-52 sm:h-64 bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://www.bluestonecateringequipments.com/wp-content/uploads/2026/01/Bluestone-Counter-Display-4.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-bs-navy/80" />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-widest text-bs-cyan mb-2">
            Complete Equipment Catalogue
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Commercial Kitchen &amp; Bakery Equipment
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-2">
            Browse in-house manufactured SS 304 equipment and authorised dealership bakery machinery across 6 core categories.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-white min-h-[65vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quick Category Pills */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-bs-navy text-white border-bs-navy'
                    : 'bg-white text-bs-navy border-bs-border hover:border-bs-cyan'
                }`}
              >
                All Categories ({PRODUCTS.length})
              </button>

              {CATEGORIES.map((cat) => {
                const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                      active
                        ? 'bg-bs-cyan text-white border-bs-cyan'
                        : 'bg-white text-bs-navy border-bs-border hover:border-bs-cyan'
                    }`}
                  >
                    {cat.name} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Origin Filter Toolbar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-6 mb-8 border-b border-bs-border">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-bs-textSecondary mr-1">
                <Filter className="w-3.5 h-3.5" /> Source:
              </span>
              {[
                { id: 'all', label: 'All Sources' },
                { id: 'inhouse', label: 'In-House SS 304 Manufactured' },
                { id: 'dealership', label: 'Authorised Dealership' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOriginFilter(item.id)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold border transition-colors ${
                    originFilter === item.id
                      ? 'bg-bs-blue text-white border-bs-blue'
                      : 'bg-bs-greyLight text-bs-navy border-bs-border hover:border-bs-cyan'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search model or category..."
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

          {/* Dedicated Category Page Shortcut when one category selected */}
          {selectedCategory !== 'all' && (
            <div className="mb-6 p-4 rounded-lg bg-bs-greyLight border border-bs-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="text-xs text-bs-textSecondary">
                Viewing filtered models in{' '}
                <strong className="text-bs-navy">
                  {CATEGORIES.find((c) => c.id === selectedCategory)?.name}
                </strong>
                . Open the dedicated category page for sub-product breakdowns.
              </div>
              <Link
                to={`/category/${selectedCategory}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-bs-blue hover:text-bs-cyan shrink-0"
              >
                <span>Open Category Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          <ProductGrid products={filteredProducts} />
        </div>
      </section>

      <SocialConnectSection />
    </div>
  );
}
