// Site-wide settings. Edit these, commit, and the site rebuilds.

export const SITE = {
  name: 'Garage Variante',
  tagline: 'Cars. Performance. Perspective.',
  url: 'https://garagevariante.com',
  description:
    'Cars. Performance. Perspective. Independent car news: new cars, industry, motorsport, performance and sales data from around the world.',
  email: 'hello@garagevariante.com',
  instagram: 'https://www.instagram.com/garagevariante/',
};

// Advertising. Leave false until an ad network approves the site.
// When true, the reserved ad slots appear on every page.
export const ADS_ENABLED = false;

// Sponsor of the monthly chart. Set to null for none, or e.g.
// { name: 'Acme Chargers', url: 'https://example.com' }
export const SPONSOR: { name: string; url: string } | null = null;
