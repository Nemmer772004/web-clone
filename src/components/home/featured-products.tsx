import { products } from '@/lib/data';
import { ProductCard } from '@/components/product/product-card';

export function FeaturedProducts() {
  const featured = products.filter(p => p.tags.includes('featured')).slice(0, 4);
  
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="text-center mb-10">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold">Sản Phẩm Nổi Bật</h2>
        <p className="mt-2 text-lg text-muted-foreground">Những sản phẩm được yêu thích nhất.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
