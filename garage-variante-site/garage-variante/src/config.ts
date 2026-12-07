// Site-wide settings. Edit these, commit, and the site rebuilds.

export const SITE = {
  name: 'Garage Variante',
  url: 'https://garagevariante.com',
  description:
    'Australian and global new car sales data: EV vs petrol vs hybrid, new car releases, and the debate, told straight.',
  email: 'hello@garagevariante.com',
  instagram: 'https://www.instagram.com/garagevariante/',
};

// Advertising. Leave false until an ad network approves the site.
// When true, the reserved ad slots appear on every page.
export const ADS_ENABLED = false;

// Sponsor of the monthly chart. Set to null for none, or e.g.
// { name: 'Acme Chargers', url: 'https://example.com' }
export const SPONSOR: { name: string; url: string } | null = null;
