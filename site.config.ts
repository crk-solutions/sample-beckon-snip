import type { SiteConfig } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  CRK Solutions SAMPLE for a prospect: Beckon Snip Hair Saloon,
 *  Gulshan-e-Hadeed Phase 1, Karachi. Real name, address, phone,
 *  Facebook and map. Prices and hours are SAMPLES until the owner
 *  confirms them. Photos are stock images. No reviews on purpose.
 * ─────────────────────────────────────────────────────────────
 */

const img = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

// Every half hour from 11:00 AM to 10:30 PM.
const timeSlots = Array.from({ length: 24 }, (_, i) => {
  const mins = 11 * 60 + i * 30;
  return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
});

const siteConfig: SiteConfig = {
  type: "salon", // "restaurant" | "cafe" | "salon"
  name: "BackOn Snip Saloon",
  tagline: "Style • Grooming • Perfection",
  url: "https://sample-beckon-snip.vercel.app",
  locality: "Gulshan-e-Hadeed Phase 1, Karachi",

  colors: {
    // Brand colours from their Facebook logo: black, silver and white.
    primary: "#c8ccd2",
    primaryText: "#0b0b0c",
    accent: "#eef0f3",
    background: "#0b0b0c",
    surface: "#17181a",
    text: "#f2f2f2",
  },

  seo: {
    title: "BackOn Snip Saloon | Men's Salon in Gulshan-e-Hadeed, Karachi",
    description:
      "Men's hair saloon near Bata Stop, Ground Road, Gulshan-e-Hadeed Phase 1, Karachi. Haircuts, fades, beard trims, shaves, facials and hair colour. Book on WhatsApp.",
    keywords: [
      "BackOn Snip Saloon",
      "men's salon Gulshan-e-Hadeed",
      "barber Gulshan-e-Hadeed Karachi",
      "hair saloon near Bata Stop",
      "beard trim Karachi",
      "men's facial Gulshan-e-Hadeed",
    ],
  },

  hero: {
    heading: "Look Sharp, Feel Confident.",
    subheading:
      "Fresh haircuts, clean fades, beard trims and shaves at BackOn Snip, 71-B Ground Road, near Bata Stop, Gulshan-e-Hadeed Phase 1.",
    image: img("1585747860715-2ba37e788b70", 1920),
    primaryButton: "See services",
    secondaryButton: "Book on WhatsApp",
  },

  about: {
    heading: "Your neighbourhood barber in Gulshan-e-Hadeed",
    paragraphs: [
      "BackOn Snip Saloon is a men's salon on Ground Road, a short walk from Bata Stop in Gulshan-e-Hadeed Phase 1. Style, grooming and perfection, for every cut.",
      "Tell your barber what you want, or ask for advice. From a quick trim to a full fade, beard shape-up and facial, we take our time so you walk out looking sharp.",
    ],
    image: img("1512690459411-b9245aed614b", 1200),
    highlights: ["Book on WhatsApp", "Clean tools", "Kids welcome", "Near Bata Stop"],
  },

  menu: {
    heading: "Services & sample prices",
    intro: "Sample prices for this preview, in PKR. BackOn Snip will confirm the final rates.",
    categories: [
      {
        name: "Hair",
        items: [
          { name: "Haircut", price: 500, description: "Cut & style", tag: "Popular" },
          { name: "Fade / Skin Fade", price: 700, description: "Sharp fade with line-up" },
          { name: "Kids Haircut", price: 350, description: "Under 12 years" },
          { name: "Hair Wash & Style", price: 250 },
          { name: "Hair Colour", price: 1000, priceNote: "from", description: "Grey coverage or full colour" },
        ],
      },
      {
        name: "Beard & Shave",
        items: [
          { name: "Beard Trim", price: 300, description: "Even length, neat neckline" },
          { name: "Beard Shape-up & Line-up", price: 400, description: "Clean cheek and neck lines" },
          { name: "Shave", price: 250, description: "Fresh blade, every client" },
          { name: "Hot Towel Shave", price: 450 },
          { name: "Beard Colour", price: 500 },
        ],
      },
      {
        name: "Facial & Grooming",
        items: [
          { name: "Face Clean-up", price: 800, description: "Cleanse & scrub" },
          { name: "Facial", price: 1500, priceNote: "from", description: "Removes sun tan and dullness" },
          { name: "Head Massage", price: 400, description: "With warm oil" },
          { name: "Eyebrow Threading", price: 150 },
        ],
      },
      {
        name: "Packages",
        items: [
          { name: "Haircut + Beard", price: 700, description: "The everyday combo", tag: "Best value" },
          { name: "Haircut + Beard + Facial", price: 2000, description: "Full fresh look" },
          { name: "Dulha (Groom) Package", price: 6000, priceNote: "from", description: "Grooming before your big day. Call to plan it" },
        ],
      },
    ],
    footnote: "Sample prices. Final price may vary with hair length and products used.",
  },

  gallery: [
    { src: img("1503951914875-452162b0f3f1"), alt: "Barber giving a close razor shave" },
    { src: img("1621605815971-fbc98d665033"), alt: "Barber tools, clippers and grooming products" },
    { src: img("1567894340315-735d7c361db0"), alt: "Barber shaping a client's hairline" },
    { src: img("1532710093739-9470acff878f"), alt: "Beard being trimmed with a brush and razor" },
    { src: img("1599351431202-1e0f0137899a"), alt: "Detailed beard line-up with a razor" },
    { src: img("1622287162716-f311baa1a2b8"), alt: "Barber styling a client's hair" },
  ],

  // Not used on this sample (sections switched off below).
  beforeAfter: { heading: "", items: [] },
  team: { heading: "", members: [] },

  booking: {
    heading: "Book your appointment",
    intro: "Choose a service, date and time. Your booking opens in WhatsApp, ready to send to BackOn Snip.",
    timeSlots,
    // Friday: break for Jumma prayers, bookings start at 2:30 PM.
    weekdaySlots: { 5: timeSlots.filter((t) => t < "12:30" || t >= "14:30") },
    maxDaysAhead: 30,
    closedWeekdays: [],
  },

  // No reviews on this sample.
  reviews: [],

  firstVisit: {
    heading: "Book your first visit",
    intro: "New to BackOn Snip? Getting your first cut is easy.",
    steps: [
      { title: "Pick your service", text: "Haircut, fade, beard, shave or facial. See the list above." },
      { title: "Choose a time", text: "Pick a day and time that suits you, no waiting in line." },
      { title: "Send on WhatsApp", text: "Your booking opens in WhatsApp. We reply to confirm your slot." },
    ],
    button: "Book my first visit",
  },

  hours: [
    { day: "Monday", hours: "11:00 AM – 11:00 PM" },
    { day: "Tuesday", hours: "11:00 AM – 11:00 PM" },
    { day: "Wednesday", hours: "11:00 AM – 11:00 PM" },
    { day: "Thursday", hours: "11:00 AM – 11:00 PM" },
    { day: "Friday", hours: "11:00 AM – 12:30 PM, 2:30 PM – 11:00 PM" },
    { day: "Saturday", hours: "11:00 AM – 11:00 PM" },
    { day: "Sunday", hours: "11:00 AM – 11:00 PM" },
  ],
  hoursNote: "Sample hours, to be confirmed by BackOn Snip.",

  contact: {
    phone: "0310 4554715",
    whatsapp: "923104554715",
    altPhone: "0336 8283343",
    whatsappMessage: "Hi BackOn Snip! I'd like to book an appointment.",
    address: "71-B Ground Road, near Bata Stop, Gulshan-e-Hadeed Phase 1, Karachi",
    mapQuery: "Beckon Snip Hair Saloon, Ground Road, Gulshan-e-Hadeed Phase 1, Karachi",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Beckon%20Snip%20Hair%20Saloon&query_place_id=ChIJY_S7JQAzsz4R8BuJCceJop0",
  },

  social: {
    facebook: "https://www.facebook.com/profile.php?id=61590505284281",
  },

  sections: {
    about: true,
    menu: true,
    gallery: true,
    reviews: false, // no reviews on this sample
    hours: true,
    contact: false, // the booking form replaces the contact form
    beforeAfter: false,
    team: false,
    booking: true,
    firstVisit: true,
  },

  credit: true,
  demoNotice:
    "Sample website made by CRK Solutions to show BackOn Snip Saloon what its website could look like. Prices and hours are samples. Photos are stock images.",
  noindex: true,
};

export default siteConfig;
