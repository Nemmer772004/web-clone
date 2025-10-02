import type { Filter, WithId } from 'mongodb';
import { ObjectId } from 'mongodb';

import type { PlaceholderImage, Product, ProductCategory } from '@/lib/types';
import { getCollection } from './mongodb';
import { getPlaceholderImagesByIds } from './placeholder-images';

const COLLECTION_NAME = 'products';

export type ProductDocument = Omit<Product, 'id'> & {
  _id?: ObjectId | string;
  id?: string;
};

function mapProduct(doc: WithId<ProductDocument>, placeholders: Map<string, PlaceholderImage>): Product {
  const { _id, ...rest } = doc;
  const id = rest.id ?? (_id instanceof ObjectId ? _id.toHexString() : String(_id));
  const images = (rest.imageIds ?? [])
    .map((imageId) => placeholders.get(imageId))
    .filter((img): img is PlaceholderImage => Boolean(img));
  return {
    ...rest,
    id,
    images,
  };
}

async function mapProductsWithImages(docs: WithId<ProductDocument>[]): Promise<Product[]> {
  const imageIds = new Set<string>();
  docs.forEach((doc) => {
    (doc.imageIds ?? []).forEach((imageId) => imageIds.add(imageId));
  });

  const placeholders = await getPlaceholderImagesByIds(Array.from(imageIds));

  return docs.map((doc) => mapProduct(doc, placeholders));
}

export async function listProducts(filter: Filter<ProductDocument> = {}, limit?: number): Promise<Product[]> {
  const collection = await getCollection<ProductDocument>(COLLECTION_NAME);
  const cursor = collection.find(filter).sort({ name: 1 });
  if (limit) {
    cursor.limit(limit);
  }
  const docs = await cursor.toArray();
  return mapProductsWithImages(docs as WithId<ProductDocument>[]);
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const filter: Filter<ProductDocument> = { tags: { $in: ['featured'] } };
  return listProducts(filter, limit);
}

export async function getProductsByCategory(category: ProductCategory): Promise<Product[]> {
  const collection = await getCollection<ProductDocument>(COLLECTION_NAME);

  if (category === 'sale') {
    const docs = await collection.find({ tags: { $in: ['sale'] } }).sort({ name: 1 }).toArray();
    return mapProductsWithImages(docs as WithId<ProductDocument>[]);
  }

  const docs = await collection.find({ category }).sort({ name: 1 }).toArray();
  return mapProductsWithImages(docs as WithId<ProductDocument>[]);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const regex = new RegExp(query, 'i');
  const filter: Filter<ProductDocument> = {
    $or: [
      { name: regex },
      { description: regex },
      { categoryName: regex },
    ],
  };
  return listProducts(filter);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const collection = await getCollection<ProductDocument>(COLLECTION_NAME);
  const doc = await collection.findOne({ slug });
  if (!doc) {
    return null;
  }
  const placeholders = await getPlaceholderImagesByIds(doc.imageIds ?? []);
  return mapProduct(doc as WithId<ProductDocument>, placeholders);
}

export async function getSimilarProducts(category: ProductCategory, productId: string, limit = 4): Promise<Product[]> {
  const collection = await getCollection<ProductDocument>(COLLECTION_NAME);

  const filter: Filter<ProductDocument> =
    category === 'sale'
      ? { tags: { $in: ['sale'] }, id: { $ne: productId } }
      : { category, id: { $ne: productId } };

  const docs = await collection.find(filter).limit(limit).sort({ name: 1 }).toArray();
  return mapProductsWithImages(docs as WithId<ProductDocument>[]);
}

export async function listCategories(): Promise<{ name: string; slug: ProductCategory }[]> {
  const collection = await getCollection<ProductDocument>(COLLECTION_NAME);

  const docs = await collection
    .aggregate<{ name: string; slug: ProductCategory }>([
      {
        $group: {
          _id: '$category',
          name: { $first: '$categoryName' },
        },
      },
      {
        $project: {
          _id: 0,
          slug: '$_id',
          name: '$name',
        },
      },
      {
        $sort: { name: 1 },
      },
    ])
    .toArray();

  const categories = docs.filter((doc) => doc.slug !== 'sale');

  const saleCount = await collection.countDocuments({ tags: { $in: ['sale'] } });
  if (saleCount > 0) {
    categories.push({ name: 'Sale', slug: 'sale' });
  }

  const order: ProductCategory[] = ['nam', 'nu', 'tre-em', 'phu-kien', 'sale'];
  const rank = (slug: ProductCategory) => {
    const index = order.indexOf(slug);
    return index === -1 ? order.length : index;
  };

  return categories.sort((a, b) => rank(a.slug) - rank(b.slug));
}
