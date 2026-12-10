// Sections of the site. Each story's `category` must be one of these keys.
export const CATEGORIES = {
  'new-cars': { label: 'New cars', path: '/new-cars/', blurb: 'Reveals, launches and prices from around the world.' },
  industry: { label: 'Industry', path: '/industry/', blurb: 'Car makers, markets, policy and the business of cars.' },
  motorsport: { label: 'Motorsport', path: '/motorsport/', blurb: 'F1, WEC, Supercars, NASCAR and more.' },
  performance: { label: 'Performance', path: '/performance/', blurb: 'Supercars, concepts, track cars and tuning.' },
  'sales-data': { label: 'Sales data', path: '/sales-data/', blurb: 'What the world is actually buying, region by region.' },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

export const formatDate = (d: string | Date) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
