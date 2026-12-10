// Loads every story in src/pages/news/*.md, newest first.
import type { CategoryKey } from './site';

export interface Story {
  url: string;
  title: string;
  description: string;
  date: string;
  category: CategoryKey;
  region?: string;
  take?: boolean;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  readMins: number;
}

const files = import.meta.glob('../pages/news/*.md', { eager: true }) as Record<string, any>;

export function getStories(): Story[] {
  return Object.values(files)
    .map((f) => {
      const words = (f.rawContent?.() ?? '').split(/\s+/).length;
      return {
        ...f.frontmatter,
        url: f.url + '/',
        readMins: Math.max(1, Math.round(words / 220)),
      } as Story;
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}
