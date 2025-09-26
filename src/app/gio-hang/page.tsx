'use client';
import { useContext } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Plus, Minus, ShoppingCart } from 'lucide-react';

import { CartContext } from '@/context/cart-context';
import { findImage } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

function formatPrice(price: number) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
}

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

  const subtotal = cart.reduce((sum, item) => {
    const price = item.product.salePrice ?? item.product.price;
    return sum + price * item.quantity;
  }, 0);

  const shippingFee = subtotal >= 2000000 || subtotal === 0 ? 0 : 30000;
  const total = subtotal + shippingFee;

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <ShoppingCart className="mx-auto h-24 w-24 text-muted-foreground" />
        <h1 className="mt-4 font-headline text-2xl font-bold">Giỏ hàng của bạn đang trống</h1>
        <p className="mt-2 text-muted-foreground">Hãy bắt đầu mua sắm để lấp đầy giỏ hàng nào!</p>
        <Button asChild className="mt-6">
          <Link href="/">Tiếp tục mua sắm</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-headline text-3xl sm:text-4xl font-bold mb-8">Giỏ hàng</h1>
      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => {
            const image = findImage(item.product.imageIds[0]);
            const price = item.product.salePrice ?? item.product.price;
            return (
              <Card key={`${item.product.id}-${item.size}-${item.color}`} className="overflow-hidden">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="relative h-24 w-24 flex-shrink-0 rounded-md overflow-hidden">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </div>
                  <div className="flex-grow">
                    <Link href={`/san-pham/${item.product.category}/${item.product.slug}`} className="font-semibold hover:underline">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">
                      {item.color} / {item.size}
                    </p>
                    <p className="text-sm font-semibold mt-1">{formatPrice(price)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.product.id, item.size, item.color, parseInt(e.target.value))}
                      className="h-8 w-14 text-center"
                    />
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="font-semibold">{formatPrice(price * item.quantity)}</div>
                  <Button variant="ghost" size="icon" className="text-muted-foreground" onClick={() => removeFromCart(item.product.id, item.size, item.color)}>
                    <X className="h-5 w-5" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Tổng kết đơn hàng</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tạm tính</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phí giao hàng</span>
                <span>{formatPrice(shippingFee)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Tổng cộng</span>
                <span>{formatPrice(total)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild size="lg" className="w-full">
                <Link href="/thanh-toan">Tiến hành thanh toán</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
