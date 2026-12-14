// RSS feed of GV stories, newest first: https://garagevariante.com/rss.xml
import { getStories } from '../lib/stories';
import { CATEGORIES } from '../lib/site';
import { SITE } from '../config';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const items = getStories().slice(0, 30).map((s) => {
    const link = new URL(s.url, SITE.url).href;
    const cat = CATEGORIES[s.category];
    const img = s.image ? `\n      <enclosure url="${new URL(s.image, SITE.url).href}" type="image/jpeg" length="0" />` : '';
    return `    <item>
      <title>${esc(s.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${esc(s.description)}</description>
      <pubDate>${new Date(s.date).toUTCString()}</pubDate>${cat ? `\n      <category>${esc(cat.label)}</category>` : ''}${img}
    </item>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE.name)}</title>
    <link>${SITE.url}/</link>
    <description>${esc(SITE.description)}</description>
    <language>en</language>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
