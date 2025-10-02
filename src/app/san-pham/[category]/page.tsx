import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/product/product-card';
import type { ProductCategory } from '@/lib/types';
import Image from 'next/image';
import { getPlaceholderImagesByIds } from '@/lib/db/placeholder-images';
import { getProductsByCategory, listCategories } from '@/lib/db/products';

export async function generateStaticParams() {
  const categories = await listCategories();
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export default async function CategoryPage({ params }: { params: { category: ProductCategory } }) {
  const categories = await listCategories();
  const category = categories.find((c) => c.slug === params.category);

  if (!category) {
    notFound();
  }

  const categoryProducts = await getProductsByCategory(params.category);
  const imageId = `category-${category.slug}`;
  const placeholders = await getPlaceholderImagesByIds([imageId, 'hero-2']);
  const categoryImage = placeholders.get(imageId) ?? placeholders.get('hero-2');

  return (
    <div>
      <section className="relative h-[40vh] w-full">
        {categoryImage && (
          <Image
            src={categoryImage.imageUrl}
            alt={`Bộ sưu tập ${category.name}`}
            fill
            className="object-cover"
            data-ai-hint={categoryImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl font-extrabold drop-shadow-lg">
            {category.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl drop-shadow-md">
            Khám phá các sản phẩm dành cho {category.name.toLowerCase()}.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">Không có sản phẩm nào trong danh mục này.</p>
          </div>
        )}
      </div>
    </div>
  );
}
