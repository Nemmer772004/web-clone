import { NextResponse } from 'next/server';

import { getPlaceholderImageById, listPlaceholderImages } from '@/lib/db/placeholder-images';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      const image = await getPlaceholderImageById(id);
      if (!image) {
        return NextResponse.json({ message: 'Image not found' }, { status: 404 });
      }
      return NextResponse.json({ image });
    }

    const images = await listPlaceholderImages();
    return NextResponse.json({ images });
  } catch (error) {
    console.error('Failed to fetch placeholder images', error);
    return NextResponse.json({ message: 'Failed to load images' }, { status: 500 });
  }
}
