// src/pages/index.tsx
import { GetServerSideProps } from 'next';
import { fetchProducts, fetchCategories } from '@/services/productService';
import { Product } from '@/types/product';
import ProductListWrapper from '@/components/ProductListWrapper';

interface HomePageProps {
  initialProducts: Product[];
  categories: string[];
}

export default function HomePage({ initialProducts, categories }: HomePageProps) {
  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900">Nexus Product Catalog</h1>
        <p className="text-lg text-gray-600 mt-2">Discover our curated collection.</p>
      </header>
      <div className="flex flex-col md:flex-row gap-12">
        <ProductListWrapper initialProducts={initialProducts} categories={categories} />
      </div>
    </main>
  );
}

// This function runs on the server to fetch data before sending the page to the client.
export const getServerSideProps: GetServerSideProps<HomePageProps> = async () => {
  const initialProducts = await fetchProducts({ limit: 20, sort: 'asc' });
  const allCategories = await fetchCategories();
  const categories = ['all', ...allCategories];

  return {
    props: {
      initialProducts,
      categories,
    },
  };
};