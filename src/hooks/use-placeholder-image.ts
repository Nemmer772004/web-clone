'use client';

import { useEffect, useMemo, useState } from 'react';
import type { PlaceholderImage } from '@/lib/types';

const cache = new Map<string, PlaceholderImage>();

async function fetchPlaceholderImage(id: string): Promise<PlaceholderImage | undefined> {
  try {
    const response = await fetch(`/api/placeholder-images?id=${encodeURIComponent(id)}`);
    if (!response.ok) {
      console.error(`Failed to fetch placeholder image ${id}`, response.statusText);
      return undefined;
    }
    const data = (await response.json()) as { image?: PlaceholderImage };
    if (data.image) {
      cache.set(data.image.id, data.image);
      return data.image;
    }
  } catch (error) {
    console.error(`Failed to fetch placeholder image ${id}`, error);
  }
  return undefined;
}

function buildMap(ids: string[]): Map<string, PlaceholderImage> {
  const map = new Map<string, PlaceholderImage>();
  ids.forEach((id) => {
    const image = cache.get(id);
    if (image) {
      map.set(id, image);
    }
  });
  return map;
}

export function usePlaceholderImages(ids: string[]) {
  const [imageMap, setImageMap] = useState<Map<string, PlaceholderImage>>(() => buildMap(ids));

  const cacheKey = useMemo(() => [...ids].sort().join('|'), [ids]);

  useEffect(() => {
    let cancelled = false;
    const missing = ids.filter((id) => !cache.has(id));

    if (missing.length === 0) {
      setImageMap(buildMap(ids));
      return;
    }

    (async () => {
      await Promise.all(missing.map((id) => fetchPlaceholderImage(id)));
      if (!cancelled) {
        setImageMap(buildMap(ids));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [cacheKey, ids]);

  return imageMap;
}

export function usePlaceholderImage(id: string | undefined) {
  const ids = useMemo(() => (id ? [id] : []), [id]);
  const map = usePlaceholderImages(ids);
  return id ? map.get(id) : undefined;
}
