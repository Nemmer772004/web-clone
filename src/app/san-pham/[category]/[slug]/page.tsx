import { notFound } from 'next/navigation';

import { ProductDetails } from '@/components/product/product-details';
import { SimilarProducts } from '@/components/product/similar-products';
import { getProductBySlug } from '@/lib/db/products';
import type { ProductCategory } from '@/lib/types';

export default async function ProductPage({ params }: { params: { slug: string; category: ProductCategory } }) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <ProductDetails product={product} />
      <SimilarProducts currentProductId={product.id} category={product.category} />
    </>
  );
}
