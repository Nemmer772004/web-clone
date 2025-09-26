'use client';

import { useContext } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { findImage } from '@/lib/placeholder-images';
import { CartContext } from '@/context/cart-context';

function formatPrice(price: number) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
}

const checkoutSchema = z.object({
  fullName: z.string().min(3, { message: 'Họ và tên là bắt buộc.' }),
  email: z.string().email({ message: 'Email không hợp lệ.' }),
  phone: z.string().regex(/^(0[3|5|7|8|9])+([0-9]{8})$/, { message: 'Số điện thoại không hợp lệ.' }),
  address: z.string().min(10, { message: 'Địa chỉ là bắt buộc.' }),
  city: z.string().min(2, { message: 'Tỉnh/Thành phố là bắt buộc.' }),
  paymentMethod: z.enum(['cod', 'card'], { required_error: 'Vui lòng chọn phương thức thanh toán.' }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { cart, clearCart } = useContext(CartContext);
  const { toast } = useToast();
  const router = useRouter();
  const heroImage = findImage('checkout-hero');

  const subtotal = cart.reduce((sum, item) => {
    const price = item.product.salePrice ?? item.product.price;
    return sum + price * item.quantity;
  }, 0);

  const shippingFee = subtotal >= 2000000 || subtotal === 0 ? 0 : 30000;
  const total = subtotal + shippingFee;

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: 'cod' },
  });

  function onSubmit(data: CheckoutFormValues) {
    console.log('Checkout data:', data);
    toast({
      title: 'Đặt hàng thành công!',
      description: 'Cảm ơn bạn đã mua sắm. Đơn hàng của bạn đang được xử lý.',
    });
    clearCart();
    router.push('/');
  }

  if (cart.length === 0) {
    router.push('/gio-hang');
    return null;
  }

  return (
    <div>
      <section className="relative h-[40vh] w-full bg-card">
        {heroImage && (
            <Image
            src={heroImage.imageUrl}
            alt="Thanh toán"
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center text-white relative">
            <h1 className="font-headline text-4xl md:text-6xl font-extrabold drop-shadow-lg">Thanh toán</h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl drop-shadow-md">Hoàn tất đơn hàng của bạn chỉ trong vài bước.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <Card>
                <CardHeader><CardTitle>Thông tin giao hàng</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem><FormLabel>Họ và tên</FormLabel><FormControl><Input placeholder="Nguyễn Văn A" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="email@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="phone" render={({ field }) => (
                      <FormItem><FormLabel>Số điện thoại</FormLabel><FormControl><Input placeholder="09xxxxxxxx" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="address" render={({ field }) => (
                    <FormItem><FormLabel>Địa chỉ</FormLabel><FormControl><Input placeholder="Số nhà, tên đường, phường/xã, quận/huyện" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="city" render={({ field }) => (
                    <FormItem><FormLabel>Tỉnh / Thành phố</FormLabel><FormControl><Input placeholder="TP. Hồ Chí Minh" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </CardContent>
              </Card>

              <Card className="mt-8">
                <CardHeader><CardTitle>Phương thức thanh toán</CardTitle></CardHeader>
                <CardContent>
                  <FormField control={form.control} name="paymentMethod" render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                          <FormItem className="flex items-center space-x-3 space-y-0 border rounded-md p-4 has-[:checked]:border-primary">
                            <FormControl><RadioGroupItem value="cod" /></FormControl>
                            <FormLabel className="font-normal">Thanh toán khi nhận hàng (COD)</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0 border rounded-md p-4 has-[:checked]:border-primary">
                            <FormControl><RadioGroupItem value="card" /></FormControl>
                            <FormLabel className="font-normal">Thanh toán bằng thẻ (Visa, Mastercard, JCB) - Sắp ra mắt</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </CardContent>
              </Card>
            </div>
            
            <div className="lg:col-span-2">
              <Card className="sticky top-24">
                <CardHeader><CardTitle>Đơn hàng của bạn</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cart.map(item => {
                       const price = item.product.salePrice ?? item.product.price;
                       return (
                        <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex justify-between items-center">
                            <div>
                                <p className="font-semibold">{item.product.name} <span className="text-sm text-muted-foreground">x{item.quantity}</span></p>
                                <p className="text-sm text-muted-foreground">{item.color} / {item.size}</p>
                            </div>
                            <p>{formatPrice(price * item.quantity)}</p>
                        </div>
                       )
                    })}
                  </div>
                  <Separator className="my-4" />
                  <div className="space-y-2">
                    <div className="flex justify-between"><span className="text-muted-foreground">Tạm tính</span><span>{formatPrice(subtotal)}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Phí giao hàng</span><span>{formatPrice(shippingFee)}</span></div>
                    <Separator className="my-2" />
                    <div className="flex justify-between font-bold text-lg"><span>Tổng cộng</span><span>{formatPrice(total)}</span></div>
                  </div>
                  <Button type="submit" size="lg" className="w-full mt-6">Hoàn tất đặt hàng</Button>
                </CardContent>
              </Card>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
