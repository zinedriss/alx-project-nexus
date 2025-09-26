// src/services/productService.ts
import { Product, SortOption } from '@/types/product';

const API_BASE_URL = 'https://fakestoreapi.com/products';

interface FetchParams {
    limit?: number;
    sort?: SortOption;
    category?: string;
}

export const fetchProducts = async ({ limit, sort, category }: FetchParams = {}): Promise<Product[]> => {
    let url = API_BASE_URL;
    const params = new URLSearchParams();

    if (category && category !== 'all') {
        url = `${API_BASE_URL}/category/${category}`;
    }

    if (limit) params.append('limit', limit.toString());
    if (sort) params.append('sort', sort);

    const queryString = params.toString();
    const finalUrl = queryString ? `${url}?${queryString}` : url;

    const response = await fetch(finalUrl); 
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
};

export const fetchCategories = async (): Promise<string[]> => {
    const response = await fetch(`${API_BASE_URL}/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
};

export const fetchProductById = async (id: string): Promise<Product | null> => {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    if (!response.ok) return null;
    return response.json();
};