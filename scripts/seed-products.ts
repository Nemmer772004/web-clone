import 'dotenv/config';

import type { ProductDocument } from '../src/lib/db/products';
import { getCollection } from '../src/lib/db/mongodb';
import { products as seedProducts } from '../src/lib/data';

async function seed() {
  const collection = await getCollection<ProductDocument>('products');

  await collection.createIndex({ slug: 1 }, { unique: true });
  await collection.createIndex({ name: 'text', description: 'text' });

  const operations = seedProducts.map((product) => ({
    updateOne: {
      filter: { slug: product.slug },
      update: { $set: product },
      upsert: true,
    },
  }));

  if (operations.length > 0) {
    await collection.bulkWrite(operations);
  }

  console.log(`Seeded ${operations.length} products`);
}

seed()
  .then(() => {
    console.log('Seed data completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Failed to seed data', error);
    process.exit(1);
  });
