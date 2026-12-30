import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Phone,
  ArrowRight,
} from 'lucide-react';
import { getProductById, getRelatedProducts } from '../data/products';
import { COMPANY_INFO } from '../data/contact';
import ProductCard from '../components/ProductCard';
import SocialConnectSection from '../components/SocialConnectSection';

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProductById(Number(id));
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setActiveImg(0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-bs-navy">Equipment Not Found</h1>
        <p className="text-sm text-bs-textSecondary max-w-md">
          The product model you requested is not available or may have moved.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-bs-navy hover:bg-bs-cyan text-white text-sm font-bold px-5 py-2.5 rounded transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Catalogue</span>
        </Link>
      </div>
    );
  }

  const images =
    product.images && product.images.length > 0
      ? product.images
      : ['https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/bg.jpg'];

  const specsEntries = product.specs ? Object.entries(product.specs) : [];
  const related = getRelatedProducts(product.id, 4);

  const whatsappMessage = `Hello Bluestone Catering and Bakery Equipments, I would like a quotation for:\n*${product.name}*\nCategory: ${product.categoryName}\nOrigin: ${product.origin}\n\nPlease share availability, sizing options, and pricing.`;
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div>
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-bs-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-bs-textSecondary flex-wrap">
            <Link to="/" className="hover:text-bs-navy transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-bs-navy transition-colors">
              Products
            </Link>
            <span>/</span>
            <Link
              to={`/category/${product.categoryId}`}
              className="hover:text-bs-cyan text-bs-blue font-semibold transition-colors"
            >
              {product.categoryName}
            </Link>
            {product.subProductName && (
              <>
                <span>/</span>
                <Link
                  to={`/category/${product.categoryId}?sub=${encodeURIComponent(
                    product.subProductName
                  )}`}
                  className="hover:text-bs-navy transition-colors"
                >
                  {product.subProductName}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-bs-navy font-semibold">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Details Body */}
      <section className="py-10 bg-bs-greyLight min-h-[65vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl border border-bs-border shadow-bs-card overflow-hidden mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Product Images */}
              <div className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-bs-border">
                <div className="relative bg-white rounded-lg border border-bs-border overflow-hidden aspect-[4/3] flex items-center justify-center mb-4">
                  <img
                    src={images[activeImg]}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain p-4"
                  />
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImg((prev) => (prev - 1 + images.length) % images.length)
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-bs-cyan hover:text-white border border-bs-border p-1.5 rounded-full shadow-sm transition-colors"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveImg((prev) => (prev + 1) % images.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-bs-cyan hover:text-white border border-bs-border p-1.5 rounded-full shadow-sm transition-colors"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveImg(i)}
                        className={`w-16 h-16 rounded border-2 overflow-hidden shrink-0 ${
                          activeImg === i ? 'border-bs-cyan' : 'border-bs-border'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} view ${i + 1}`}
                          className="w-full h-full object-contain p-1 bg-white"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Specifications & Summary */}
              <div className="p-6 sm:p-8 flex flex-col">
                <div className="mb-3">
                  {product.isDealership ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Authorised Dealership</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-bs-cyanLight text-bs-navy border border-bs-cyan/40">
                      <CheckCircle2 className="w-3.5 h-3.5 text-bs-blue" />
                      <span>{product.origin}</span>
                    </span>
                  )}
                </div>

                <div className="text-xs font-bold uppercase tracking-wider text-bs-blue mb-1.5">
                  {product.categoryName}
                  {product.subProductName ? ` • ${product.subProductName}` : ''}
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-bs-navy tracking-tight mb-4">
                  {product.name}
                </h1>

                {product.isDealership && (
                  <div className="mb-4 p-3.5 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-900 leading-relaxed">
                      Supplied through {COMPANY_INFO.name} under an authorised dealership arrangement (not manufactured in-house). Installation, warranty coordination, and service support are available through our engineering desk.
                    </p>
                  </div>
                )}

                <p className="text-sm text-bs-textSecondary leading-relaxed mb-5">
                  {product.description || product.shortDesc}
                </p>

                {product.features && product.features.length > 0 && (
                  <div className="mb-6">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-bs-navy mb-2.5">
                      Standard Features
                    </h2>
                    <ul className="space-y-1.5 text-xs text-bs-textSecondary">
                      {product.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-bs-cyan shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-auto pt-4 border-t border-bs-border space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>

                    <Link
                      to={`/enquiry?product=${encodeURIComponent(product.name)}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-bs-navy hover:bg-bs-blue text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Request Formal Quote</span>
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-bs-textSecondary">
                    <Phone className="w-3.5 h-3.5 text-bs-cyan" />
                    <span>Direct Sales Desk:</span>
                    <a
                      href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
                      className="font-bold text-bs-navy hover:text-bs-cyan"
                    >
                      {COMPANY_INFO.phones.primary}
                    </a>
                    <span>/</span>
                    <a
                      href={`tel:${COMPANY_INFO.phones.secondaryRaw}`}
                      className="font-bold text-bs-navy hover:text-bs-cyan"
                    >
                      {COMPANY_INFO.phones.secondary}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Verified Technical Specifications Table */}
          {specsEntries.length > 0 && (
            <div className="bg-white rounded-xl border border-bs-border shadow-bs-card overflow-hidden mb-10">
              <div className="px-6 py-4 bg-bs-navy text-white">
                <h2 className="text-base font-bold">Verified Technical Specifications</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left">
                  <tbody>
                    {specsEntries.map(([key, value], idx) => (
                      <tr
                        key={key}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-bs-greyLight'}
                      >
                        <th className="px-6 py-3 font-bold text-bs-navy w-1/3 border-r border-bs-border">
                          {key}
                        </th>
                        <td className="px-6 py-3 text-bs-textSecondary">{value}</td>
                      </tr>
                    ))}
                    <tr className={specsEntries.length % 2 === 0 ? 'bg-white' : 'bg-bs-greyLight'}>
                      <th className="px-6 py-3 font-bold text-bs-navy w-1/3 border-r border-bs-border">
                        Service Support
                      </th>
                      <td className="px-6 py-3 text-bs-textSecondary">
                        Installation, commissioning &amp; AMC service support available via Chennai &amp; Madurai offices
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Related Equipment */}
          {related.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-extrabold text-bs-navy">
                  Related Equipment in {product.categoryName}
                </h2>
                <Link
                  to={`/category/${product.categoryId}`}
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-bs-blue hover:text-bs-cyan"
                >
                  <span>View Category</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                {related.map((rel) => (
                  <ProductCard key={rel.id} product={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <SocialConnectSection />
    </div>
  );
}
