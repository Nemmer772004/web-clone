'use client';
import { useEffect, useState } from 'react';

import { getPersonalizedProductRecommendations } from '@/ai/flows/personalized-product-recommendations';
import type { Product } from '@/lib/types';
import { ProductCard } from '@/components/product/product-card';
import { Skeleton } from '@/components/ui/skeleton';

type ProductsResponse = {
  products: Product[];
};

export function AiRecommendations() {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      const userProfile = "User has viewed 'Giày Chạy Bộ Năng Động' and 'Áo Thun Thể Thao Pro'. User has purchased 'Quần Legging Yoga Co Giãn'.";

      try {
        const response = await fetch('/api/products?limit=20');
        if (!response.ok) {
          throw new Error('Failed to load products');
        }

        const { products }: ProductsResponse = await response.json();
        const availableProducts = products.map((p) => `${p.name}: ${p.description}`).join('\n');

        const result = await getPersonalizedProductRecommendations({
          userProfile,
          products: availableProducts,
        });

        if (result && result.recommendations) {
          // Find the full product objects based on the recommended names
          const recommendedProducts = result.recommendations
            .map((name) => products.find((p) => p.name === name))
            .filter((p): p is Product => p !== undefined);
          setRecommendations(recommendedProducts);
        }
      } catch (error) {
        console.error("Failed to get AI recommendations:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <section className="bg-card py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-headline text-3xl sm:text-4xl font-bold">Gợi Ý Cho Bạn</h2>
            <p className="mt-2 text-lg text-muted-foreground">Sản phẩm được chọn lọc dành riêng cho bạn.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-square w-full rounded-lg" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (recommendations.length === 0) {
    return null; // Don't show the section if there are no recommendations
  }

  return (
    <section className="bg-card py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold">Gợi Ý Cho Bạn</h2>
          <p className="mt-2 text-lg text-muted-foreground">Sản phẩm được chọn lọc dành riêng cho bạn.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {recommendations.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
