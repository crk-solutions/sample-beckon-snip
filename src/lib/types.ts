// Types for site.config.ts. You normally never need to edit this file.

export type BusinessType = "restaurant" | "cafe" | "salon";

export type MenuItem = {
  name: string;
  /** Price in PKR, as a plain number (e.g. 850). Use priceNote for "from" prices. */
  price: number;
  description?: string;
  /** Shown before the price, e.g. "from" or "per person". */
  priceNote?: string;
  /** Small badge, e.g. "Popular", "New", "Spicy". */
  tag?: string;
};

export type MenuCategory = {
  name: string;
  items: MenuItem[];
};

export type OpeningHours = {
  day: string;
  /** e.g. "9:00 AM – 11:00 PM" or "Closed" */
  hours: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export type Review = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** e.g. "Google review" */
  source?: string;
};

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  /** One short line, e.g. "12 years experience, fade specialist". */
  bio?: string;
};

export type BeforeAfter = {
  title: string;
  before: string;
  after: string;
  /** Short note under the pair, e.g. "Skin fade + beard shape-up". */
  caption?: string;
};

export type SiteConfig = {
  /** restaurant, cafe or salon: changes labels ("Menu" vs "Services") and SEO data. */
  type: BusinessType;
  name: string;
  tagline: string;
  /** Live URL once deployed, no trailing slash. Used for SEO, sitemap and share images. */
  url: string;
  /** Short city/area used in SEO text, e.g. "Bahadurabad, Karachi". */
  locality: string;

  colors: {
    /** Main brand colour (buttons, headings accents). */
    primary: string;
    /** Text colour on top of the primary colour. */
    primaryText: string;
    /** Secondary accent (badges, stars, highlights). */
    accent: string;
    /** Page background. */
    background: string;
    /** Section background for alternating sections. */
    surface: string;
    /** Main text colour. */
    text: string;
  };

  seo: {
    title: string;
    description: string;
    keywords: string[];
  };

  hero: {
    heading: string;
    subheading: string;
    image: string;
    primaryButton: string;
    secondaryButton: string;
  };

  about: {
    heading: string;
    paragraphs: string[];
    image: string;
    highlights: string[];
  };

  /** Called "Menu" for restaurants/cafés and "Services" for salons. */
  menu: {
    heading: string;
    intro?: string;
    categories: MenuCategory[];
    footnote?: string;
  };

  gallery: GalleryImage[];

  /** Before/after pairs (salons). */
  beforeAfter: {
    heading: string;
    intro?: string;
    items: BeforeAfter[];
    /** Small notice under the section, e.g. that photos are samples. */
    note?: string;
  };

  team: {
    heading: string;
    intro?: string;
    members: TeamMember[];
  };

  /** Appointment booking form. Services come from the menu/services list. */
  booking: {
    heading: string;
    intro?: string;
    /** Bookable time slots, 24-hour "HH:MM", e.g. ["11:00", "11:30"]. */
    timeSlots: string[];
    /** Different slots for some weekdays (0 = Sunday ... 6 = Saturday), e.g. Friday prayer break. */
    weekdaySlots?: Partial<Record<number, string[]>>;
    /** How many days ahead people can book. */
    maxDaysAhead: number;
    /** Days of the week the salon is closed (0 = Sunday ... 6 = Saturday). */
    closedWeekdays?: number[];
  };

  reviews: Review[];
  /** Shown under the reviews, e.g. "These are sample reviews". */
  reviewsNote?: string;
  hours: OpeningHours[];
  /** Small note under opening hours, e.g. "Sample hours, to be confirmed". */
  hoursNote?: string;

  /** "Book your first visit" section, used instead of reviews when a business has none to show. */
  firstVisit?: {
    heading: string;
    intro?: string;
    steps: { title: string; text: string }[];
    button: string;
  };

  contact: {
    phone: string;
    /** International format, digits only, e.g. "923001234567". */
    whatsapp: string;
    /** Pre-filled WhatsApp message. */
    whatsappMessage: string;
    email?: string;
    address: string;
    /** What Google Maps should search for in the map embed. */
    mapQuery: string;
    /** Optional exact Google Maps place link (used for "Get directions"). */
    mapLink?: string;
    /** Optional second phone number shown in Find us. */
    altPhone?: string;
  };

  social: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    googleReviews?: string;
  };

  /** Turn sections on or off. Landing page = hero, menu, hours, contact. */
  sections: {
    about: boolean;
    menu: boolean;
    gallery: boolean;
    reviews: boolean;
    hours: boolean;
    contact: boolean;
    beforeAfter: boolean;
    team: boolean;
    booking: boolean;
    firstVisit?: boolean;
  };

  /** Show "Website by CRK Solutions — 0339 2766707" (links to CRK WhatsApp) in the footer. */
  credit: boolean;
  /** Shown in the footer for demo sites, e.g. "Demo website. This business is fictional." */
  demoNotice?: string;
  /** Keep search engines away (samples made for a prospect before they agree). */
  noindex?: boolean;
};
