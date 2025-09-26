// src/components/FilterSidebar.tsx
import React from 'react';
import { SortOption } from '@/types/product';

interface FilterSidebarProps {
    categories: string[];
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
    sortOrder: SortOption;
    onSortChange: (order: SortOption) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ categories, selectedCategory, onCategoryChange, sortOrder, onSortChange }) => {
    return (
        <aside className="w-full md:w-64 lg:w-72 p-6 bg-white rounded-lg shadow-md sticky top-8 h-fit">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Filters</h2>
            <div className="mb-8">
                <h3 className="font-semibold text-lg mb-3 text-gray-700">Category</h3>
                <div className="space-y-2">
                    {categories.map((category) => (
                        <label key={category} className="flex items-center space-x-3 cursor-pointer">
                            <input type="radio" name="category" value={category} checked={selectedCategory === category} onChange={() => onCategoryChange(category)} className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500" />
                            <span className="capitalize text-gray-600 hover:text-indigo-600">{category}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div>
                <h3 className="font-semibold text-lg mb-3 text-gray-700">Sort by Price</h3>
                <select value={sortOrder} onChange={(e) => onSortChange(e.target.value as SortOption)} className="w-full border border-gray-300 p-2 rounded-md focus:ring-indigo-500 focus:border-indigo-500">
                    <option value="asc">Price: Low to High</option>
                    <option value="desc">Price: High to Low</option>
                </select>
            </div>
        </aside>
    );
};

export default FilterSidebar;