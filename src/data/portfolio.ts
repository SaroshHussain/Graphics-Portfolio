export type PortfolioItem = {
  id: string
  title: string
  image: string
  category: 'logos' | 'social' | 'flyers' | 'brochures' | 'stationery' | 'cards'
  description: string
  tags?: string[]
}

export const logos: PortfolioItem[] = [
  {
    id: 'logo-wall',
    title: 'Identity Collection',
    image: '/LOGOS/logos 2.png',
    category: 'logos',
    description: 'Curated logomarks and brand signatures designed for versatility and clarity.',
    tags: ['Branding', 'Identity'],
  },
]

export const socialMediaPosts: PortfolioItem[] = [
  {
    id: 'social-cloud-tower',
    title: 'Cloud Tower Launch Campaign',
    image: '/Social Media posts/cloud tower 1.jpg',
    category: 'social',
    description: 'Real estate launch visuals featuring offers, location anchors, and conversion-focused storytelling.',
    tags: ['Real Estate', 'Campaign'],
  },
  {
    id: 'social-wonderlust',
    title: 'Wonderlust Travel Promotions',
    image: '/Social Media posts/Wonderlust.jpg',
    category: 'social',
    description: 'Destination-led campaign creatives with strong visual hierarchy and seasonal offers.',
    tags: ['Travel', 'Campaign'],
  },
  {
    id: 'social-protein-factor',
    title: 'Protein Factor Nutrition Grid',
    image: '/Social Media posts/protein factor.jpg',
    category: 'social',
    description: 'Fitness and meal-plan content system balancing educational posts and promotional placements.',
    tags: ['Nutrition', 'Social Strategy'],
  },
  {
    id: 'social-leads',
    title: 'Leads360 Growth Visuals',
    image: '/Social Media posts/leads.jpg',
    category: 'social',
    description: 'Agency-oriented social assets built for lead generation and service positioning.',
    tags: ['Marketing', 'Lead Gen'],
  },
  {
    id: 'social-insure',
    title: 'Insure Guardian Awareness Series',
    image: '/Social Media posts/insure garden.jpg',
    category: 'social',
    description: 'Trust-led insurance creatives with clear CTA framing and family-focused communication.',
    tags: ['Insurance', 'Awareness'],
  },
  {
    id: 'social-foodiefest',
    title: 'FoodieFest Event Pack',
    image: '/Social Media posts/foodiefest.jpg',
    category: 'social',
    description: 'Event campaign visuals promoting festival lineups, dates, and audience excitement.',
    tags: ['Event', 'Promotional'],
  },
  {
    id: 'social-digital-dynamo',
    title: 'Digital Dynamo Brand Feed',
    image: '/Social Media posts/digitaldynamo.jpg',
    category: 'social',
    description: 'Modern brand feed composition with consistent rhythm, contrast, and campaign structure.',
    tags: ['Agency', 'Brand Feed'],
  },
]

export const flyers: PortfolioItem[] = [
  {
    id: 'flyer-mockup',
    title: 'Event Flyer Mockup',
    image: '/Flyers/Flyer Mockup.jpg',
    category: 'flyers',
    description: 'Large-format promotional flyer exploring bold hierarchy and event-first visual messaging.',
    tags: ['Print', 'Poster'],
  },
  {
    id: 'flyer-foodfest',
    title: 'Food Fest Flyer',
    image: '/Flyers/foodfestflyer.jpg',
    category: 'flyers',
    description: 'Vibrant culinary event flyer with layered typography and callout-driven layout.',
    tags: ['Food', 'Event'],
  },
  {
    id: 'flyer-prime-properties',
    title: 'Prime Properties Flyer',
    image: '/Flyers/primepropertiesflyer.jpg',
    category: 'flyers',
    description: 'Real estate promotional flyer focused on trust signals and lead-conversion clarity.',
    tags: ['Real Estate', 'Marketing'],
  },
]

export const brochures: PortfolioItem[] = [
  {
    id: 'brochure-2',
    title: 'Corporate Brochure Spread I',
    image: '/Brochures/2.jpg',
    category: 'brochures',
    description: 'Editorial brochure composition balancing dense information with visual breathing room.',
    tags: ['Editorial', 'Brand'],
  },
  {
    id: 'brochure-3',
    title: 'Corporate Brochure Spread II',
    image: '/Brochures/3.jpg',
    category: 'brochures',
    description: 'Modular print layout system with modern grid logic and polished content hierarchy.',
    tags: ['Print', 'Grid'],
  },
  {
    id: 'brochure-7wonder',
    title: '7 Wonder City Booking Form',
    image: '/Brochures/7 Wonder City Booking Form Mockup.jpg',
    category: 'brochures',
    description: 'Form-driven real estate collateral designed for trust, readability, and conversion.',
    tags: ['Real Estate', 'Collateral'],
  },
]

export const stationery: PortfolioItem[] = [
  {
    id: 'stationery-wonderlust',
    title: 'Wonderlust Stationery System',
    image: '/stationary/wonderlust.jpg',
    category: 'stationery',
    description: 'Complete brand stationery set with cohesive visual language across touchpoints.',
    tags: ['Brand System', 'Print'],
  },
  {
    id: 'stationery-digital-dynamo',
    title: 'Digital Dynamo Corporate Kit',
    image: '/stationary/digitaldynamo.jpg',
    category: 'stationery',
    description: 'Corporate stationery collection for business identity consistency and recognition.',
    tags: ['Corporate', 'Identity'],
  },
  {
    id: 'stationery-creative',
    title: 'Creative Studio Stationery',
    image: '/stationary/creative.jpg',
    category: 'stationery',
    description: 'Flat-lay branded stationery designed to communicate personality and professionalism.',
    tags: ['Studio', 'Flat-lay'],
  },
]

export const cardsCollection: PortfolioItem[] = [
  {
    id: 'cards-main',
    title: 'Premium Card Collection',
    image: '/Cards/3.jpg',
    category: 'cards',
    description: 'A versatile card direction spanning business, invitation, greeting, and promotional formats.',
    tags: ['Business Card', 'Invitation', 'Greeting'],
  },
]

export const uiUxCaseStudies = [
  {
    id: 'ui-bachat',
    title: 'Bachat - Price Watch Experience',
    summary:
      'A practical UI system for product discovery and price awareness focused on clarity and trust.',
    chips: ['Desktop', 'Mobile', 'Design System', 'Prototype'],
    images: [
      '/Social Media posts/leads.jpg',
      '/Social Media posts/digitaldynamo.jpg',
      '/Social Media posts/cloud tower 1.jpg',
    ],
  },
  {
    id: 'ui-studynest',
    title: 'StudyNest Learning Product',
    summary:
      'UI/UX concept for a mobile-first learning platform with navigation clarity and engagement loops.',
    chips: ['Mobile', 'User Flow', 'Wireframe', 'Prototype'],
    images: [
      '/Social Media posts/protein factor.jpg',
      '/Social Media posts/foodiefest.jpg',
      '/Social Media posts/Wonderlust.jpg',
    ],
  },
]

export const blogPosts = [
  {
    id: 'blog-1',
    title: 'Building Brand Recognition Through Visual Consistency',
    category: 'Branding',
    date: '2026-06-28',
    readingTime: '6 min read',
    excerpt:
      'How design systems for social media and print can increase recall, trust, and conversion over time.',
    image: '/Social Media posts/digitaldynamo.jpg',
    featured: true,
  },
  {
    id: 'blog-2',
    title: 'Typography Rhythm for Social Campaigns',
    category: 'Typography',
    date: '2026-05-11',
    readingTime: '4 min read',
    excerpt:
      'A practical framework for balancing loud promotional copy with premium editorial style.',
    image: '/Social Media posts/foodiefest.jpg',
    featured: false,
  },
  {
    id: 'blog-3',
    title: 'From Wireframes to High-Conversion UI Screens',
    category: 'UI/UX',
    date: '2026-04-16',
    readingTime: '7 min read',
    excerpt:
      'An inside look at transforming product ideas into polished interface systems in Figma.',
    image: '/Social Media posts/leads.jpg',
    featured: false,
  },
]
