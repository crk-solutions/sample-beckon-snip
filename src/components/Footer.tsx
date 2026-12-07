import { navLinks, phoneLink, site } from "@/lib/site";
import FacebookIcon from "./FacebookIcon";

const socialLabels: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  googleReviews: "Google",
};

export default function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => !!url);
  return (
    <footer className="border-t border-primary/25 bg-black px-4 pb-28 pt-14 text-white/75 sm:px-6 md:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold text-primary">{site.name}</p>
          <p className="mt-2 text-sm">{site.tagline}</p>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-3 text-sm">
              {socials.map(([key, url]) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1.5 hover:bg-primary hover:text-primary-text">
                    {key === "facebook" && <FacebookIcon size={16} />}
                    {socialLabels[key] ?? key}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold text-white">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks().map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <address className="text-sm not-italic">
          <p className="font-semibold text-white">Find us</p>
          <p className="mt-3">{site.contact.address}</p>
          <p className="mt-2">
            <a href={phoneLink()} className="hover:text-white">
              {site.contact.phone}
            </a>
          </p>
          {site.contact.altPhone && (
            <p className="mt-1">
              <a href={`tel:${site.contact.altPhone.replace(/[^\d+]/g, "")}`} className="hover:text-white">
                {site.contact.altPhone}
              </a>
            </p>
          )}
          {site.contact.email && (
            <p className="mt-2">
              <a href={`mailto:${site.contact.email}`} className="hover:text-white">
                {site.contact.email}
              </a>
            </p>
          )}
        </address>
      </div>
      {site.demoNotice && (
        <p className="mx-auto mt-10 max-w-6xl rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-xs text-accent">{site.demoNotice}</p>
      )}
      <div className="mx-auto mt-6 flex max-w-6xl flex-col gap-2 border-t border-white/15 pt-6 text-xs sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        {site.credit && (
          <p>
            <a href="https://wa.me/923392766707" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
              Website by CRK Solutions — 0339 2766707
            </a>
          </p>
        )}
      </div>
    </footer>
  );
}
