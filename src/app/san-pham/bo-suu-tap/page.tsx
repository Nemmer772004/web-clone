import { ProductCard } from '@/components/product/product-card';
import Image from 'next/image';
import { getPlaceholderImagesByIds } from '@/lib/db/placeholder-images';
import { listProducts } from '@/lib/db/products';

export default async function CollectionPage() {
  const collectionProducts = await listProducts();
  const placeholders = await getPlaceholderImagesByIds(['hero-3']);
  const collectionImage = placeholders.get('hero-3');

  return (
    <div>
      <section className="relative h-[40vh] w-full">
        {collectionImage && (
          <Image
            src={collectionImage.imageUrl}
            alt="Bộ sưu tập"
            fill
            className="object-cover"
            data-ai-hint={collectionImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl font-extrabold drop-shadow-lg">
            Bộ Sưu Tập
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl drop-shadow-md">
            Khám phá những sản phẩm tinh hoa được lựa chọn kỹ lưỡng.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {collectionProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {collectionProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">Chưa có sản phẩm nào trong bộ sưu tập.</p>
        )}
      </div>
    </div>
  );
}
