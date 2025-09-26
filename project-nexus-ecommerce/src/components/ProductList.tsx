// src/components/ProductList.tsx
'use client'; // This directive is not needed in Pages Router, but good practice.

import { useState, useEffect } from 'react';
import { Product, SortOption } from '@/types/product';
import { fetchProducts } from '@/services/productService';
import ProductCard from './ProductCard';

interface ProductListProps {
  initialProducts: Product[];
  selectedCategory: string;
  sortOrder: SortOption;
}

export default function ProductList({ initialProducts, selectedCategory, sortOrder }: ProductListProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const fetchedProducts = await fetchProducts({ category: selectedCategory, sort: sortOrder, limit: 20 });
      setProducts(fetchedProducts);
      setLoading(false);
    };

    loadProducts();
  }, [selectedCategory, sortOrder]);

  if (loading) return <div className="text-center text-xl p-10 flex-1">Loading...</div>;

  if (products.length === 0) return <div className="text-center text-xl p-10 text-gray-500 flex-1">No products found.</div>;

  return (
    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}