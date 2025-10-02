import Image from 'next/image';
import Link from 'next/link';
import { getPlaceholderImagesByIds } from '@/lib/db/placeholder-images';
import { ArrowRight } from 'lucide-react';

const categoryItems = [
  { name: 'Nam', slug: 'nam', imageId: 'category-men' },
  { name: 'Nữ', slug: 'nu', imageId: 'category-women' },
  { name: 'Trẻ em', slug: 'tre-em', imageId: 'category-kids' },
];

export async function FeaturedCategories() {
  const imageIds = categoryItems.map((category) => category.imageId);
  const imageMap = await getPlaceholderImagesByIds(imageIds);
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="text-center mb-10">
        <h2 className="font-headline text-3xl sm:text-4xl font-bold">Khám Phá Danh Mục</h2>
        <p className="mt-2 text-lg text-muted-foreground">Tìm kiếm sản phẩm phù hợp với bạn.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {categoryItems.map((category) => {
          const image = imageMap.get(category.imageId);
          return (
            <Link key={category.slug} href={`/san-pham/${category.slug}`} className="group relative block overflow-hidden rounded-lg shadow-lg">
              {image && (
                <Image
                  src={image.imageUrl}
                  alt={`Danh mục ${category.name}`}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint={image.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="font-headline text-2xl lg:text-3xl font-bold text-white">
                  {category.name}
                </h3>
                <div className="mt-2 inline-flex items-center gap-2 text-accent font-semibold">
                  Xem ngay <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
