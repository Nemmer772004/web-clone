import 'dotenv/config';

import placeholderData from '../src/lib/placeholder-images.json';
import { getCollection } from '../src/lib/db/mongodb';
import type { PlaceholderImage } from '../src/lib/types';

async function seedPlaceholderImages() {
  const collection = await getCollection<PlaceholderImage>('placeholderImages');
  await collection.createIndex({ id: 1 }, { unique: true });

  const operations = placeholderData.placeholderImages.map((image) => ({
    updateOne: {
      filter: { id: image.id },
      update: { $set: image },
      upsert: true,
    },
  }));

  if (operations.length > 0) {
    await collection.bulkWrite(operations);
  }

  console.log(`Seeded ${operations.length} placeholder images`);
}

seedPlaceholderImages()
  .then(() => {
    console.log('Seed placeholder images completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Failed to seed placeholder images', error);
    process.exit(1);
  });
