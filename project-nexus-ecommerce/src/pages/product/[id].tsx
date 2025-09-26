// src/pages/product/[id].tsx
import { GetServerSideProps } from 'next';
import { fetchProductById } from '@/services/productService';
import { Product } from '@/types/product';
import Link from 'next/link';

interface ProductPageProps {
  product: Product | null;
}

export default function ProductDetailPage({ product }: ProductPageProps) {
  if (!product) {
    return <div className="text-center text-2xl p-12">Product not found.</div>;
  }

  return (
    <div className="container mx-auto p-4 md:p-8 min-h-screen">
      <div className="bg-white rounded-lg shadow-xl p-6 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center h-96">
            <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain" />
          </div>
          <div className="flex flex-col h-full">
            <Link href="/" className="text-indigo-600 hover:underline mb-4">&larr; Back to Catalog</Link>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{product.title}</h1>
            <p className="text-sm text-gray-500 capitalize bg-gray-100 px-2 py-1 rounded-full w-fit mb-4">{product.category}</p>
            <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
            <div className="flex items-center mb-6">
                <span className="text-yellow-400">{'★'.repeat(Math.round(product.rating.rate))}</span>
                <span className="text-gray-300">{'★'.repeat(5 - Math.round(product.rating.rate))}</span>
                <span className="text-gray-600 ml-2">({product.rating.count} reviews)</span>
            </div>
            <div className="mt-auto">
                <p className="text-4xl font-extrabold text-indigo-600 mb-6">${product.price.toFixed(2)}</p>
                <button className="w-full bg-indigo-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// This fetches data for a single product on the server.
export const getServerSideProps: GetServerSideProps<ProductPageProps> = async (context) => {
  const { id } = context.params!;
  const product = await fetchProductById(id as string);
  return { props: { product } };
};