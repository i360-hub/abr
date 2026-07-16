// America's Best Realty — single source of truth for NAP + site config.
// Golden rule (per build brief §1): ONE business identity everywhere.
// No conflicting emails, addresses, or phone numbers.

export const business = {
  name: "America's Best Realty",
  shortName: 'ABR',
  tagline: 'Dream Big',
  owner: 'Diana Hilyard',

  // NAP — use this exact info site-wide.
  address: {
    street: '25898 I-30 North',
    locality: 'Bryant',
    region: 'AR',
    postalCode: '72022',
    country: 'US',
  },
  phoneDisplay: '(501) 231-2359',
  phoneHref: '15012312359', // tel: value
  email: 'americasbestproperties@gmail.com',

  primaryMarket: 'Central Arkansas + Hot Springs area',
  extendedService: 'Manufactured-home sales statewide (Arkansas)',
  areaServed: ['Central Arkansas', 'Hot Springs', 'Arkansas'],

  // [CONFIRM] before launch — do not invent these.
  hours: null, // e.g. 'Mon–Fri 9–5'  [CONFIRM]
  priceRange: null, // e.g. '$$'  [CONFIRM]
  social: {
    facebook: '', // [CONFIRM]
    instagram: '', // [CONFIRM]
  },
} as const;

export const fullAddress = `${business.address.street}, ${business.address.locality}, ${business.address.region} ${business.address.postalCode}`;

// Primary navigation. `built: false` items are planned for Phase 2/3 and are
// hidden from the header until their pages exist (flip to true when built).
export const navPrimary = [
  { label: 'Home', href: '/', built: true },
  { label: 'Buy', href: '/listings', built: true },
  { label: 'New Construction', href: '/new-construction', built: true },
  { label: 'Manufactured', href: '/manufactured-homes', built: true },
  { label: 'Communities', href: '/communities', built: true },
  { label: 'Sell', href: '/sellers', built: true },
  { label: 'About', href: '/about', built: true },
  { label: 'Hot Springs', href: '/hot-springs-area', built: true },
  { label: 'Contact', href: '/contact', built: true },
];

export const footerLinks = [
  { label: 'Buy / Listings', href: '/listings' },
  { label: 'Sell Your Home', href: '/sellers' },
  { label: 'About Us', href: '/about' },
  { label: 'Rentals', href: '/rentals' },
  { label: 'Contact', href: '/contact' },
];
