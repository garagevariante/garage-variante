// Fetches the latest headlines from the RSS feeds in src/data/feeds.json
// each time the site is built. Only the headline, publisher and link are
// shown, and every headline links to the original story.
// If no feed can be reached, src/data/headlines-fallback.json is used.
import { XMLParser } from 'fast-xml-parser';
import feeds from '../data/feeds.json';
import fallback from '../data/headlines-fallback.json';
import type { CategoryKey } from './site';

export interface Headline {
  title: string;
  source: string;
  url: string;
  category: CategoryKey;
  date: string;
}

const PER_FEED = 8;
const MAX_AGE_DAYS = 7;

const decode = (s: string) =>
  s
    .replace(/<[^>]*>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#039;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();

async function readFeed(feed: (typeof feeds)[number]): Promise<Headline[]> {
  const res = await fetch(feed.url, {
    headers: { 'User-Agent': 'GarageVarianteBot/1.0 (+https://garagevariante.com)' },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`${feed.name}: HTTP ${res.status}`);
  const xml = await res.text();
  const doc = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '' }).parse(xml);
  const items = doc?.rss?.channel?.item ?? doc?.feed?.entry ?? [];
  const list = Array.isArray(items) ? items : [items];
  return list.slice(0, PER_FEED).flatMap((it: any) => {
    const title = decode(String(it.title?.['#text'] ?? it.title ?? ''));
    const link = typeof it.link === 'string' ? it.link : it.link?.href ?? it.guid?.['#text'] ?? '';
    const date = it.pubDate ?? it.published ?? it.updated ?? '';
    if (!title || !String(link).startsWith('http')) return [];
    return [{ title, url: String(link).trim(), source: feed.name, category: feed.category as CategoryKey, date: new Date(date || Date.now()).toISOString() }];
  });
}

let cache: Promise<Headline[]> | undefined;

export function getHeadlines(): Promise<Headline[]> {
  cache ??= (async () => {
    const results = await Promise.allSettled(feeds.map(readFeed));
    results.forEach((r, i) => r.status === 'rejected' && console.warn(`[headlines] ${feeds[i].name} skipped: ${r.reason}`));
    const cutoff = Date.now() - MAX_AGE_DAYS * 86400000;
    const all = results
      .flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
      .filter((h) => +new Date(h.date) > cutoff);
    const seen = new Set<string>();
    const unique = all.filter((h) => !seen.has(h.title.toLowerCase()) && seen.add(h.title.toLowerCase()));
    unique.sort((a, b) => +new Date(b.date) - +new Date(a.date));
    return unique.length ? unique : (fallback as Headline[]);
  })();
  return cache;
}

export const timeAgo = (iso: string) => {
  const mins = Math.round((Date.now() - +new Date(iso)) / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
};
