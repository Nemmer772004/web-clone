'use client';

import { useContext, useEffect, useState } from 'react';
import Image from 'next/image';
import { ShieldCheck, ShoppingCart, Star, Truck } from 'lucide-react';

import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { CartContext } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';

function formatPrice(price: number) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
}

type ProductDetailsProps = {
  product: Product;
};

export function ProductDetails({ product }: ProductDetailsProps) {
  const { addToCart } = useContext(CartContext);
  const { toast } = useToast();
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();

  useEffect(() => {
    if (!selectedSize && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product.sizes, selectedSize]);

  useEffect(() => {
    if (!selectedColor && product.colors.length > 0) {
      setSelectedColor(product.colors[0].name);
    }
  }, [product.colors, selectedColor]);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast({
        title: 'Vui lòng chọn tùy chọn',
        description: 'Bạn cần chọn kích cỡ và màu sắc trước khi thêm vào giỏ hàng.',
        variant: 'destructive',
      });
      return;
    }

    addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    });

    toast({
      title: 'Đã thêm vào giỏ hàng',
      description: `${product.name} đã được thêm vào giỏ hàng của bạn.`,
    });
  };

  const mainImage = product.images?.[0];
  const secondaryImage = product.images?.[1];
  const hasSale = product.salePrice && product.salePrice < product.price;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            {mainImage && (
              <Image
                src={mainImage.imageUrl}
                alt={product.name}
                width={800}
                height={800}
                className="w-full h-auto object-cover rounded-lg shadow-lg"
                data-ai-hint={mainImage.imageHint}
                priority
              />
            )}
          </div>
          {secondaryImage && (
            <div className="col-span-2">
              <Image
                src={secondaryImage.imageUrl}
                alt={`${product.name} detail`}
                width={800}
                height={800}
                className="w-full h-auto object-cover rounded-lg shadow-lg"
                data-ai-hint={secondaryImage.imageHint}
              />
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div>
            <p className="text-sm font-medium text-primary">{product.categoryName}</p>
            <h1 className="font-headline text-3xl sm:text-4xl font-bold mt-1">{product.name}</h1>

            <div className="flex items-center gap-2 mt-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.reviewCount} đánh giá)</span>
            </div>

            <div className="flex items-baseline gap-3 mt-4">
              <p className={`font-headline font-bold text-3xl ${hasSale ? 'text-destructive' : 'text-foreground'}`}>
                {formatPrice(hasSale ? product.salePrice! : product.price)}
              </p>
              {hasSale && (
                <p className="font-headline text-xl text-muted-foreground line-through">
                  {formatPrice(product.price)}
                </p>
              )}
              {product.tags.includes('new') && (
                <Badge variant="default" className="bg-primary text-primary-foreground">
                  Mới
                </Badge>
              )}
              {hasSale && <Badge variant="destructive">Sale</Badge>}
            </div>
          </div>

          <Separator className="my-6" />

          <div className="space-y-4">
            <p className="text-muted-foreground">{product.description}</p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="size" className="text-sm font-medium text-foreground">
                  Kích cỡ
                </label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger id="size" className="mt-1">
                    <SelectValue placeholder="Chọn kích cỡ" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.sizes.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label htmlFor="color" className="text-sm font-medium text-foreground">
                  Màu sắc
                </label>
                <Select value={selectedColor} onValueChange={setSelectedColor}>
                  <SelectTrigger id="color" className="mt-1">
                    <SelectValue placeholder="Chọn màu" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.colors.map((color) => (
                      <SelectItem key={color.name} value={color.name}>
                        {color.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full mt-4 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="mr-2 h-5 w-5" /> Thêm vào giỏ hàng
            </Button>
          </div>

          <Separator className="my-6" />

          <div className="space-y-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <Truck className="h-5 w-5 text-primary" />
              <p>Miễn phí giao hàng cho đơn hàng trên 2.000.000đ</p>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <p>Chính sách đổi trả trong 30 ngày</p>
            </div>
          </div>

          <Separator className="my-6" />

          <div>
            <h3 className="font-headline text-lg font-semibold mb-2">Thông tin chi tiết</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{product.details}</p>

            <h3 className="font-headline text-lg font-semibold mt-4 mb-2">Hướng dẫn bảo quản</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{product.care}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
