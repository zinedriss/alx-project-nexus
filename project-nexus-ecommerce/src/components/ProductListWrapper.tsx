// src/components/ProductListWrapper.tsx
'use client';

import { useState } from 'react';
import { Product, SortOption } from '@/types/product';
import FilterSidebar from './FilterSidebar';
import ProductList from './ProductList';

interface WrapperProps {
  initialProducts: Product[];
  categories: string[];
}

export default function ProductListWrapper({ initialProducts, categories }: WrapperProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState<SortOption>('asc');

  return (
    <>
      <FilterSidebar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
      />
      <ProductList
        initialProducts={initialProducts}
        selectedCategory={selectedCategory}
        sortOrder={sortOrder}
      />
    </>
  );
}