import type { WithId } from 'mongodb';

import { getCollection } from './mongodb';
import type { PlaceholderImage } from '@/lib/types';

const COLLECTION_NAME = 'placeholderImages';

type PlaceholderImageDocument = PlaceholderImage & {
  _id?: unknown;
};

function mapPlaceholderImage(doc: WithId<PlaceholderImageDocument>): PlaceholderImage {
  const { _id, ...rest } = doc;
  return rest;
}

export async function getPlaceholderImagesByIds(ids: string[]): Promise<Map<string, PlaceholderImage>> {
  if (ids.length === 0) {
    return new Map();
  }

  const collection = await getCollection<PlaceholderImageDocument>(COLLECTION_NAME);
  const docs = await collection.find({ id: { $in: ids } }).toArray();
  const map = new Map<string, PlaceholderImage>();
  docs.forEach((doc) => {
    const image = mapPlaceholderImage(doc as WithId<PlaceholderImageDocument>);
    map.set(image.id, image);
  });
  return map;
}

export async function getPlaceholderImageById(id: string): Promise<PlaceholderImage | null> {
  const collection = await getCollection<PlaceholderImageDocument>(COLLECTION_NAME);
  const doc = await collection.findOne({ id });
  if (!doc) {
    return null;
  }
  return mapPlaceholderImage(doc as WithId<PlaceholderImageDocument>);
}

export async function listPlaceholderImages(): Promise<PlaceholderImage[]> {
  const collection = await getCollection<PlaceholderImageDocument>(COLLECTION_NAME);
  const docs = await collection.find({}).toArray();
  return docs.map((doc) => mapPlaceholderImage(doc as WithId<PlaceholderImageDocument>));
}
