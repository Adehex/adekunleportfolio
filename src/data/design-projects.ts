import type { Project, ProjectImage } from './projects';

const image = (name: string, alt: string, width: number, height: number): ProjectImage => ({
  src: `/images/design/${name}.webp`, alt, width, height,
});

type DesignEntry = {
  slug: string;
  title: string;
  description: string;
  overview: string;
  categories: string[];
  cover: ProjectImage;
  gallery?: ProjectImage[];
  deliverables: string[];
  featured?: boolean;
};

const toisCover = image('tois-business-card', 'TOIS Fashion minimalist business cards', 1900, 1069);

const entries: DesignEntry[] = [
  {
    slug: 'tois-fashion', title: 'TOIS Fashion',
    description: 'A neutral, type-led identity system for a contemporary unisex fashion brand.',
    overview: 'The identity uses restrained typography and a palette of black, ivory, sand, taupe and olive. The system carries the same visual language from the primary logo to business cards, packaging, social posts and product advertising.',
    categories: ['Brand Identity', 'Logo Design', 'Business Cards', 'Social Media Design', 'Marketing Materials'],
    cover: toisCover,
    gallery: [
      image('tois-logo-primary', 'TOIS Fashion primary logo', 1900, 1357),
      image('tois-typography', 'TOIS Fashion typography system', 1900, 903),
      toisCover,
      image('tois-packaging-mockup', 'TOIS Fashion packaging mockup', 1900, 1900),
      image('tois-instagram', 'TOIS Fashion Instagram artwork', 1900, 1900),
      image('tois-advertisement', 'TOIS Fashion product advertisement', 1520, 1900),
    ],
    deliverables: ['Visual identity', 'Typography system', 'Business cards', 'Packaging', 'Social media and advertising'],
    featured: true,
  },
  {
    slug: 'nova-edge', title: 'Nova Edge',
    description: 'Corporate identity and stationery visuals for a consulting brand.',
    overview: 'Nova Edge’s identity uses a consistent visual treatment across its business cards and stationery. The original portfolio also lists logo design and brand guidelines as part of the project.',
    categories: ['Brand Identity', 'Logo Design', 'Business Cards'],
    cover: image('nova-edge-card', 'Nova Edge Consulting business card mockup', 1900, 1069),
    deliverables: ['Logo design', 'Brand guidelines', 'Corporate stationery'],
  },
  {
    slug: 'savore-food', title: 'Savore Food',
    description: 'A colourful packaging and promotional identity for a food brand.',
    overview: 'The packaging applies an energetic visual identity to food delivery boxes. The original portfolio extends the system to menus and promotional flyers.',
    categories: ['Brand Identity', 'Logo Design', 'Marketing Materials', 'Flyers & Posters'],
    cover: image('savore-packaging', 'Savore Food packaging artwork shown on delivery boxes', 1900, 1900),
    deliverables: ['Logo design', 'Packaging', 'Menu design', 'Advertising'],
  },
  {
    slug: 'kora-tech', title: 'Kora Tech',
    description: 'Digital product branding and website hero art for a technology platform.',
    overview: 'The Kora Tech project pairs clean typography with bold product visuals. The website hero shows how the identity translates into a digital product presentation.',
    categories: ['Brand Identity', 'UI/UX Design', 'Social Media Design'],
    cover: image('kora-tech-hero', 'Kora Tech website hero artwork', 1900, 1069),
    deliverables: ['Visual identity', 'Website hero', 'App promotion', 'Social media'],
  },
  {
    slug: 'creative-summit', title: 'Creative Summit',
    description: 'Event identity and promotional layout for Creative Summit 2026.',
    overview: 'The Creative Summit identity carries a consistent visual language across the event flyer, tickets, schedule and social media materials.',
    categories: ['Brand Identity', 'Flyers & Posters', 'Social Media Design'],
    cover: image('creative-summit-flyer', 'Creative Summit 2026 event flyer', 1520, 1900),
    deliverables: ['Event flyer', 'Tickets', 'Schedule', 'Social media'],
  },
  {
    slug: 'oriki', title: 'Oriki',
    description: 'Advertising artwork designed to keep the brand consistent across outdoor and digital formats.',
    overview: 'The Oriki portfolio entry shows how the campaign identity transfers from billboard artwork to web banners and social media.',
    categories: ['Billboard Design', 'Marketing Materials', 'Social Media Design'],
    cover: image('oriki-billboard', 'Wide Oriki billboard artwork', 1900, 633),
    deliverables: ['Billboard', 'Web banners', 'Promotional flyers', 'Social media'],
  },
  {
    slug: 'social-media-collection', title: 'Social Media Collection',
    description: 'A collection of social designs for products, promotions and restaurants.',
    overview: 'The collection brings together layouts for social posts, product advertising and promotional offers. The restaurant artwork is the available example from the original portfolio.',
    categories: ['Social Media Design', 'Marketing Materials'],
    cover: image('social-restaurant', 'Social media artwork promoting a restaurant', 1900, 1900),
    deliverables: ['Post templates', 'Product ads', 'Promotions', 'Story layouts'],
  },
  {
    slug: 'creative-studio', title: 'Creative Studio',
    description: 'A promotional flyer using bold type and geometric artwork.',
    overview: 'The flyer uses a bright orange and deep blue palette and geometric forms to frame a creative studio’s design and strategy message.',
    categories: ['Flyers & Posters', 'Marketing Materials'],
    cover: image('agency-flyer', 'Orange and blue Creative Studio agency flyer', 1024, 1024),
    deliverables: ['Flyer layout', 'Typography', 'Visual graphics'],
  },
  {
    slug: 'soundwave-festival', title: 'Soundwave Festival',
    description: 'Outdoor artwork for a summer music festival.',
    overview: 'Palm silhouettes, saturated colour and expressive lettering give the Soundwave poster its festival character. The portfolio presents the piece as a billboard design.',
    categories: ['Billboard Design', 'Marketing Materials'],
    cover: image('festival-billboard', 'Colourful Soundwave music festival billboard', 1024, 1024),
    deliverables: ['Billboard artwork', 'Typography', 'Colour direction'],
  },
  {
    slug: 'lagos-nights', title: 'Lagos Nights',
    description: 'A high-energy promotional flyer for an Afrobeats concert.',
    overview: 'Bright colours, dimensional typography and patterned accents bring the Lagos nightlife theme into the event artwork.',
    categories: ['Flyers & Posters', 'Marketing Materials'],
    cover: image('afrobeats-flyer', 'Neon Lagos Nights Afrobeats concert flyer', 1024, 1024),
    deliverables: ['Flyer layout', 'Typography', 'Visual graphics'],
  },
  {
    slug: 'owambe-night', title: 'Owambe Night',
    description: 'An emerald and gold invitation for an Owambe celebration.',
    overview: 'The invitation pairs a formal typographic hierarchy with decorative borders inspired by Yoruba Aso-Oke textiles.',
    categories: ['Flyers & Posters'],
    cover: image('owambe-flyer', 'Emerald and gold Owambe Night invitation', 1024, 1024),
    deliverables: ['Invitation layout', 'Typography', 'Decorative borders'],
  },
  {
    slug: 'jollof-and-vibes', title: 'Jollof & Vibes',
    description: 'A promotional food festival flyer using warm colours and illustrated dishes.',
    overview: 'Playful lettering and illustrations of Nigerian dishes give the festival poster a food-first visual identity.',
    categories: ['Flyers & Posters', 'Marketing Materials'],
    cover: image('jollof-flyer', 'Illustrated Jollof and Vibes food festival flyer', 1024, 1024),
    deliverables: ['Flyer artwork', 'Typography', 'Illustration layout'],
  },
];

export const designProjects: Project[] = entries.map(({ categories, deliverables, ...entry }) => ({
  ...entry,
  id: `design-${entry.slug}`,
  category: 'design',
  designCategories: categories,
  features: deliverables,
  attribution: 'Artwork from Adekunle’s graphic design portfolio.',
}));
