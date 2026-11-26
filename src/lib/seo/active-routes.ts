import seoDatabase from '@/data/seo-database.json';

export interface SeoPageData {
  title: string;
  description: string;
  h1: string;
  category: string;
  slug: string;
  content?: string | null;
}

const db = seoDatabase as Record<string, SeoPageData>;
const allKeys = Object.keys(db);

// 1. High-intent priority categories: developer brand, micro-market, intent, luxury, configurations
const highIntentCategories = new Set([
  'brand',
  'micro-market',
  'intent',
  'luxury',
  'configuration',
  'comparison',
  'blog',
  'Pune_Real_Estate'
]);

const coreKeys = allKeys.filter((k) => highIntentCategories.has(db[k]?.category));

// 2. High-intent Mahalunge queries (all keys targeting mahalunge in slug or title)
const mahalungeKeys = allKeys.filter((k) => {
  if (highIntentCategories.has(db[k]?.category)) return false;
  const s = (k + ' ' + (db[k]?.title || '')).toLowerCase();
  return s.includes('mahalunge');
});

// 3. High-intent Baner queries (top keys targeting baner in slug or title)
const banerKeys = allKeys.filter((k) => {
  if (highIntentCategories.has(db[k]?.category)) return false;
  const s = (k + ' ' + (db[k]?.title || '')).toLowerCase();
  return !s.includes('mahalunge') && s.includes('baner');
}).slice(0, 500);

// Combine and deduplicate
export const activeProgrammaticKeys: string[] = Array.from(
  new Set([...coreKeys, ...mahalungeKeys, ...banerKeys])
);

export const activeProgrammaticKeySet: Set<string> = new Set(activeProgrammaticKeys);

export function getActivePageData(slugKey: string): SeoPageData | undefined {
  return db[slugKey];
}
