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

// Affiliate banner (AliExpress). Set to null to hide it everywhere.
// To swap the banner, paste the new link and image address from AliExpress Portals.
export const AFFILIATE_BANNER: { href: string; img: string; width: number; height: number; alt: string } | null = {
  href: 'https://s.click.aliexpress.com/e/_c4TPN2XF?bz=725*90',
  img: 'https://ae-pic-a1.aliexpress-media.com/kf/S9855a8b720c14ef9a5fba0105d5ed70c4.png',
  width: 725,
  height: 90,
  alt: 'Shop on AliExpress',
};
