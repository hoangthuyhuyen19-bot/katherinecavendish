/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["appliance","review","comparison"],
    guides: ["design","guide"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Fitted Interiors, Done Right',
    heroFallbackDescription: 'Design guides and fitting advice for kitchens, bedrooms and home offices.',
    heroCtaText: 'Read The Guide',

    featuredEyebrow: 'Projects',
    featuredTitle: 'Rooms We Love',

    destinationsEyebrow: 'Compared',
    destinationsTitle: 'Appliance & Fitting Reviews',
    destinationsSubtitle: 'Worktops, appliances and fittings, side by side',

    guidesEyebrow: 'Design',
    guidesTitle: 'Interior Design Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Interiors Articles',

    emptyStateTitle: 'Measuring Up',
    emptyStateDescription: 'New design guides are being drawn up as we speak.',

    newsletterTitle: 'Design Your Home Well',
    newsletterDescription: 'Layout ideas and fitting advice, monthly',
  },
};
