import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/contact';

export default function ProductCard({ product }) {
  if (!product) return null;

  const mainImage =
    product.images && product.images.length > 0
      ? product.images[0]
      : 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/bg.jpg';

  const whatsappMessage = `Hello Bluestone Catering and Bakery Equipments, I would like a quotation for: ${product.name} (${product.origin}).`;
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="bg-white rounded-lg border-2 border-bs-cyan/75 hover:border-bs-cyan shadow-bs-card hover:shadow-bs-hover transition-all duration-300 flex flex-col justify-between p-4 sm:p-5 group h-full">
      {/* Product Image */}
      <Link
        to={`/product/${product.id}`}
        className="w-full h-44 sm:h-52 flex items-center justify-center overflow-hidden mb-4 relative rounded bg-white"
      >
        <img
          src={mainImage}
          alt={product.name}
          loading="lazy"
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />

        <span
          className={`absolute top-1 left-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
            product.isDealership
              ? 'bg-amber-100 text-amber-800 border border-amber-200'
              : 'bg-bs-cyanLight text-bs-navy border border-bs-cyan/30'
          }`}
        >
          {product.isDealership ? 'Dealership' : 'SS 304'}
        </span>
      </Link>

      {/* Info */}
      <div className="text-center flex-grow flex flex-col justify-between">
        <div>
          <div className="text-[11px] font-semibold text-bs-blue uppercase tracking-wide mb-1">
            {product.subProductName || product.categoryName}
          </div>
          <h3 className="font-bold text-bs-navy text-sm sm:text-base group-hover:text-bs-cyan transition-colors line-clamp-2 mb-2">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          {product.shortDesc && (
            <p className="text-xs text-bs-textSecondary line-clamp-2 mb-4 leading-relaxed">
              {product.shortDesc}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="pt-2 flex items-center gap-2 mt-auto">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 bg-bs-blue hover:bg-bs-cyan text-white font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded transition-colors text-center"
          >
            Know More
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded transition-colors shrink-0"
            title={`Enquire about ${product.name} on WhatsApp`}
            aria-label={`WhatsApp enquiry for ${product.name}`}
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
