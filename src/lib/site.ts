import site from "@site";

export { site };

/** "Rs 1,250" */
export function formatPKR(amount: number) {
  return `Rs ${amount.toLocaleString("en-PK")}`;
}

export function whatsappLink(message = site.contact.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function phoneLink() {
  return `tel:${site.contact.phone.replace(/[^\d+]/g, "")}`;
}

export const labels = {
  menu: site.type === "salon" ? "Services" : "Menu",
  menuCta: site.type === "salon" ? "See services" : "See the menu",
  order: site.type === "salon" ? "Book on WhatsApp" : "Order on WhatsApp",
  book: "Book Appointment",
};

/** Navbar links for the sections that are switched on. */
export function navLinks() {
  const links: { href: string; label: string }[] = [];
  if (site.sections.about) links.push({ href: "#about", label: "About" });
  if (site.sections.menu) links.push({ href: "#menu", label: labels.menu });
  if (site.sections.team) links.push({ href: "#team", label: "Team" });
  if (site.sections.beforeAfter) links.push({ href: "#before-after", label: "Results" });
  if (site.sections.gallery) links.push({ href: "#gallery", label: "Gallery" });
  if (site.sections.reviews) links.push({ href: "#reviews", label: "Reviews" });
  if (site.sections.firstVisit && site.firstVisit) links.push({ href: "#first-visit", label: "First visit" });
  if (site.sections.hours) links.push({ href: "#visit", label: site.social.facebook ? "Find us" : "Visit us" });
  if (site.sections.contact) links.push({ href: "#contact", label: "Contact" });
  return links;
}

export const schemaType = {
  restaurant: "Restaurant",
  cafe: "CafeOrCoffeeShop",
  salon: "BeautySalon",
}[site.type];
