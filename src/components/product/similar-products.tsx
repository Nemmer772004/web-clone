import { products } from '@/lib/data';
import { ProductCard } from '@/components/product/product-card';
import type { ProductCategory } from '@/lib/types';

type SimilarProductsProps = {
  category: ProductCategory;
  currentProductId: string;
};

export function SimilarProducts({ category, currentProductId }: SimilarProductsProps) {
  const similarProducts = products
    .filter(p => p.category === category && p.id !== currentProductId)
    .slice(0, 4);

  if (similarProducts.length === 0) {
    return null;
  }

  return (
    <section className="bg-card py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold">Sản Phẩm Tương Tự</h2>
          <p className="mt-2 text-lg text-muted-foreground">Có thể bạn cũng sẽ thích</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {similarProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
