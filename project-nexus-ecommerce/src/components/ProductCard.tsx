// src/components/ProductCard.tsx
import React from 'react';
import { Product } from '@/types/product';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="border border-gray-200 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 bg-white flex flex-col">
      <div className="relative h-64 w-full p-4">
        <img src={product.image} alt={product.title} className="h-full w-full object-contain" />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-md font-semibold text-gray-800 line-clamp-2 h-12">{product.title}</h3>
        <p className="text-lg font-bold text-indigo-600 mt-2">${product.price.toFixed(2)}</p>
        <div className="mt-auto pt-4">
          <p className="text-sm text-gray-500 capitalize mb-3">{product.category}</p>
          <Link href={`/product/${product.id}`} passHref>
            <button className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;