import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '@/lib/types';
import { findImage } from '@/lib/placeholder-images';

function formatPrice(price: number) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
}

export function ProductCard({ product }: { product: Product }) {
  const image = findImage(product.imageIds[0]);
  const hasSale = product.salePrice && product.salePrice < product.price;

  return (
    <Card className="w-full max-w-sm overflow-hidden rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300">
      <Link href={`/san-pham/${product.category}/${product.slug}`} className="block">
        <CardContent className="p-0">
          <div className="relative aspect-square">
            {image && (
              <Image
                src={image.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                data-ai-hint={image.imageHint}
              />
            )}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              {product.tags.includes('new') && <Badge variant="default" className="bg-primary text-primary-foreground">Mới</Badge>}
              {hasSale && <Badge variant="destructive">Sale</Badge>}
            </div>
          </div>
          <div className="p-4">
            <p className="text-sm text-muted-foreground">{product.categoryName}</p>
            <h3 className="font-headline text-lg font-semibold truncate mt-1">{product.name}</h3>
            <div className="flex items-baseline gap-2 mt-2">
              <p className={`font-semibold text-lg ${hasSale ? 'text-destructive' : 'text-foreground'}`}>
                {formatPrice(hasSale ? product.salePrice! : product.price)}
              </p>
              {hasSale && (
                <p className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.price)}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
