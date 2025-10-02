import { NextResponse } from 'next/server';
import { z } from 'zod';

import { createOrder } from '@/lib/db/orders';
import { findUserByEmail } from '@/lib/db/users';
import type { ProductCategory } from '@/lib/types';

const productCategoryEnum = z.enum(['nam', 'nu', 'tre-em', 'phu-kien', 'sale']);

const orderItemSchema = z.object({
  productId: z.string().min(1),
  productName: z.string().min(1),
  productSlug: z.string().min(1),
  productCategory: productCategoryEnum,
  imageUrl: z.string().url().optional(),
  price: z.number().nonnegative(),
  quantity: z.number().int().positive(),
  size: z.string().min(1),
  color: z.string().min(1),
});

const customerSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(8),
  address: z.string().min(5),
  city: z.string().min(2),
});

const orderSchema = z.object({
  userId: z.string().optional(),
  userEmail: z.string().email().optional(),
  items: z.array(orderItemSchema).min(1),
  subtotal: z.number().nonnegative(),
  shippingFee: z.number().nonnegative(),
  total: z.number().nonnegative(),
  paymentMethod: z.enum(['cod', 'card']),
  customer: customerSchema,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = orderSchema.safeParse(body);

    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      return NextResponse.json({ message: 'Dữ liệu đặt hàng không hợp lệ', errors }, { status: 400 });
    }

    const { userId, userEmail, items, subtotal, shippingFee, total, paymentMethod, customer } = parsed.data;

    if (total !== subtotal + shippingFee) {
      return NextResponse.json({ message: 'Tổng tiền không khớp.' }, { status: 400 });
    }

    if (userEmail) {
      const user = await findUserByEmail(userEmail);
      if (!user) {
        return NextResponse.json({ message: 'Tài khoản không tồn tại.' }, { status: 404 });
      }
      if (!userId || user.id !== userId) {
        return NextResponse.json({ message: 'Thông tin người dùng không khớp.' }, { status: 400 });
      }
    }

    const order = await createOrder({
      userId,
      userEmail,
      items,
      subtotal,
      shippingFee,
      total,
      paymentMethod,
      customer,
    });

    return NextResponse.json({ message: 'Đặt hàng thành công', order }, { status: 201 });
  } catch (error) {
    console.error('Failed to create order', error);
    return NextResponse.json({ message: 'Không thể tạo đơn hàng.' }, { status: 500 });
  }
}
