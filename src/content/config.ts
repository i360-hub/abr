import { z, defineCollection } from 'astro:content';

// Content collections — listings, communities, floorplans, news.
// Phase 1 sets up the typed schemas; collections are populated in later phases
// with real client data (never placeholder listings — see brief §3.3).

const listings = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    type: z.enum(['home', 'land', 'new-construction', 'manufactured']),
    status: z.enum(['available', 'coming-soon', 'under-contract', 'sold']),
    price: z.number().optional(),
    beds: z.number().optional(),
    baths: z.number().optional(),
    acreage: z.number().optional(),
    sqft: z.number().optional(),
    city: z.string(),
    state: z.string().default('AR'),
    images: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    publishDate: z.date().optional(),
  }),
});

const communities = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    hook: z.string(),
    city: z.string(),
    county: z.string().optional(),
    schoolDistrict: z.string().optional(),
    lotSizeMin: z.number().optional(),
    lotSizeMax: z.number().optional(),
    status: z.enum(['available', 'coming-soon', 'sold-out']).default('available'),
    geo: z.object({ lat: z.number(), lng: z.number() }).optional(),
    images: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

const floorplans = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    beds: z.number().optional(),
    baths: z.number().optional(),
    sqft: z.number().optional(),
    homeType: z.enum(['manufactured', 'new-construction']),
    features: z.array(z.string()).default([]),
    images: z.array(z.string()).default([]),
    status: z.enum(['available', 'coming-soon']).default('available'),
  }),
});

const news = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.date(),
    author: z.string().default("America's Best Realty"),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { listings, communities, floorplans, news };
