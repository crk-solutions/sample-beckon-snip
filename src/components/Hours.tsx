import { phoneLink, site } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import FacebookIcon from "./FacebookIcon";

/** Opening hours + address + Google Map embed (no API key needed). */
export default function Hours() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.contact.mapQuery)}&output=embed`;
  const directions = site.contact.mapLink || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.contact.mapQuery)}`;

  return (
    <section id="visit" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Opening hours & location" title="Find us" />
        <div className="grid gap-8 md:grid-cols-5">
          <div className="rounded-3xl border border-primary/15 bg-surface p-6 sm:p-8 md:col-span-2">
            <h3 className="font-display text-xl font-bold">Opening hours</h3>
            <dl className="mt-4 divide-y divide-ink/10 text-sm">
              {site.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-4 py-2.5">
                  <dt className="font-medium">{h.day}</dt>
                  <dd className={`text-right ${h.hours.toLowerCase() === "closed" ? "text-red-400" : "text-ink/75"}`}>{h.hours}</dd>
                </div>
              ))}
            </dl>
            {site.hoursNote && <p className="mt-3 text-xs text-ink/55">{site.hoursNote}</p>}
            <h3 className="mt-8 font-display text-xl font-bold">Address</h3>
            <p className="mt-2 text-ink/80">{site.contact.address}</p>
            {site.contact.altPhone && (
              <p className="mt-2 text-sm text-ink/70">
                Also call: <a href={`tel:${site.contact.altPhone.replace(/[^\d+]/g, "")}`} className="font-semibold hover:text-primary">{site.contact.altPhone}</a>
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={directions} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-text hover:opacity-90">
                {site.contact.mapLink ? "Open in Google Maps" : "Get directions"}
              </a>
              <a href={phoneLink()} className="rounded-full border border-primary/40 px-5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary">
                Call {site.contact.phone}
              </a>
              {site.social.facebook && (
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1877F2] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                >
                  <FacebookIcon size={16} />
                  Follow us on Facebook
                </a>
              )}
            </div>
          </div>
          <div className="min-h-80 overflow-hidden rounded-3xl shadow-sm md:col-span-3">
            <iframe
              title={`Map showing ${site.name}`}
              src={mapSrc}
              className="h-full min-h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
