import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products = [], emptyMessage = 'No equipment found matching your selection.' }) {
  if (!products || products.length === 0) {
    return (
      <div className="py-14 px-4 text-center bg-bs-greyLight rounded-xl border border-bs-border">
        <p className="text-sm font-semibold text-bs-navy mb-1">No matching models</p>
        <p className="text-xs text-bs-textSecondary">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
