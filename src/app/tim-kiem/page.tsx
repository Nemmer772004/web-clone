'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SearchX } from 'lucide-react';
import Link from 'next/link';

import type { Product } from '@/lib/types';
import { ProductCard } from '@/components/product/product-card';
import { Button } from '@/components/ui/button';

type ProductsResponse = {
  products: Product[];
};

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts(search: string) {
      try {
        setLoading(true);
        const response = await fetch(`/api/products?search=${encodeURIComponent(search)}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data: ProductsResponse = await response.json();
        setFilteredProducts(data.products);
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.error('Failed to search products', error);
          setFilteredProducts([]);
        }
      } finally {
        setLoading(false);
      }
    }

    if (query) {
      fetchProducts(query);
    } else {
      setFilteredProducts([]);
    }

    return () => {
      controller.abort();
    };
  }, [query]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {query ? (
        <>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold mb-8">
            Kết quả tìm kiếm cho "{query}"
          </h1>
          {loading ? (
            <p className="text-center text-muted-foreground">Đang tìm kiếm sản phẩm...</p>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <SearchX className="mx-auto h-24 w-24 text-muted-foreground" />
              <h2 className="mt-4 font-headline text-2xl font-bold">Không tìm thấy sản phẩm</h2>
              <p className="mt-2 text-muted-foreground">
                Chúng tôi không tìm thấy sản phẩm nào phù hợp với từ khóa của bạn.
              </p>
              <Button asChild className="mt-6">
                <Link href="/">Tiếp tục mua sắm</Link>
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16">
            <h1 className="font-headline text-2xl font-bold">Vui lòng nhập từ khóa để tìm kiếm</h1>
        </div>
      )}
    </div>
  );
}
