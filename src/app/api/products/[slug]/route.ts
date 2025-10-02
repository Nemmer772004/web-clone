import { NextResponse } from 'next/server';

import { getProductBySlug } from '@/lib/db/products';

export async function GET(
  _request: Request,
  { params }: { params: { slug: string } },
) {
  try {
    const product = await getProductBySlug(params.slug);

    if (!product) {
      return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error('Failed to fetch product', error);
    return NextResponse.json({ message: 'Failed to fetch product' }, { status: 500 });
  }
}
