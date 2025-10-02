import { NextResponse } from 'next/server';

import {
  getFeaturedProducts,
  getProductsByCategory,
  listProducts,
  searchProducts,
} from '@/lib/db/products';
import type { ProductCategory } from '@/lib/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const searchTerm = searchParams.get('search');
  const category = searchParams.get('category') as ProductCategory | null;
  const featured = searchParams.get('featured');
  const limitParam = searchParams.get('limit');
  const limit = limitParam ? Number.parseInt(limitParam, 10) : undefined;

  try {
    if (searchTerm) {
      const products = await searchProducts(searchTerm);
      return NextResponse.json({ products });
    }

    if (category) {
      const products = await getProductsByCategory(category);
      return NextResponse.json({ products });
    }

    if (featured === 'true') {
      const products = await getFeaturedProducts(limit ?? 4);
      return NextResponse.json({ products });
    }

    const products = await listProducts({}, limit);
    return NextResponse.json({ products });
  } catch (error) {
    console.error('Failed to fetch products', error);
    return NextResponse.json({ message: 'Failed to fetch products' }, { status: 500 });
  }
}
