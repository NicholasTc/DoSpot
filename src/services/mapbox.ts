import { PlaceSearchResult } from '../types';

const MAPBOX_TOKEN = process.env.EXPO_PUBLIC_MAPBOX_TOKEN;

export function isMapboxConfigured(): boolean {
  return Boolean(MAPBOX_TOKEN);
}

export async function searchPlaces(query: string): Promise<PlaceSearchResult[]> {
  if (!query.trim()) {
    return [];
  }

  if (!MAPBOX_TOKEN) {
    return getFallbackSearchResults(query);
  }

  const encoded = encodeURIComponent(query.trim());
  const url =
    `https://api.mapbox.com/geocoding/v5/mapbox.places/${encoded}.json` +
    `?access_token=${MAPBOX_TOKEN}&autocomplete=true&limit=5`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Mapbox search failed');
  }

  const data = await response.json();
  return (data.features ?? []).map((feature: any) => ({
    id: feature.id,
    name: feature.text,
    latitude: feature.center[1],
    longitude: feature.center[0],
    address: feature.place_name,
  }));
}

function getFallbackSearchResults(query: string): PlaceSearchResult[] {
  const samples: PlaceSearchResult[] = [
    {
      id: 'fallback_bookstore',
      name: 'UCSD Bookstore',
      latitude: 32.8801,
      longitude: -117.234,
      address: 'UCSD Bookstore, La Jolla, CA',
    },
    {
      id: 'fallback_trader_joes',
      name: "Trader Joe's",
      latitude: 32.872,
      longitude: -117.211,
      address: "Trader Joe's, La Jolla, CA",
    },
    {
      id: 'fallback_library',
      name: 'Geisel Library',
      latitude: 32.881,
      longitude: -117.237,
      address: 'Geisel Library, La Jolla, CA',
    },
  ];

  const normalized = query.toLowerCase();
  return samples.filter(
    (item) =>
      item.name.toLowerCase().includes(normalized) ||
      item.address?.toLowerCase().includes(normalized),
  );
}
