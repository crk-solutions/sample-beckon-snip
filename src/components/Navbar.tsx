"use client";

import { useEffect, useState } from "react";
import { labels, navLinks, site, whatsappLink } from "@/lib/site";
import FacebookIcon from "./FacebookIcon";

const cta = site.sections.booking
  ? { href: "#booking", label: labels.book, external: false }
  : { href: whatsappLink(), label: labels.order, external: true };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = navLinks();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid ? "border-b border-primary/15 bg-bg/95 text-ink shadow-lg shadow-black/30 backdrop-blur" : "bg-transparent text-white"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" aria-label={site.name} className="font-display text-xl font-bold tracking-tight">
          <span className="text-primary">{site.name.split(" ")[0]}</span> {site.name.split(" ").slice(1).join(" ")}
        </a>

        <ul className="hidden items-center gap-5 text-sm font-medium lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="opacity-90 transition hover:opacity-100 hover:text-accent">
                {l.label}
              </a>
            </li>
          ))}
          {site.social.facebook && (
            <li>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.name} on Facebook`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-current/30 opacity-90 transition hover:border-primary hover:bg-primary hover:text-primary-text hover:opacity-100"
              >
                <FacebookIcon size={17} />
              </a>
            </li>
          )}
          <li>
            <a
              href={cta.href}
              {...(cta.external && { target: "_blank", rel: "noopener noreferrer" })}
              className="rounded-full bg-primary px-4 py-2 font-semibold text-primary-text transition hover:opacity-90"
            >
              {cta.label}
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-1 lg:hidden">
        {site.social.facebook && (
          <a
            href={site.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} on Facebook`}
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:text-primary"
          >
            <FacebookIcon size={20} />
          </a>
        )}
        <button
          type="button"
          className="-mr-2 p-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-primary/15 bg-bg px-4 pb-4 lg:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium">
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={cta.href}
              onClick={() => setOpen(false)}
              {...(cta.external && { target: "_blank", rel: "noopener noreferrer" })}
              className="block rounded-full bg-primary py-3 text-center font-semibold text-primary-text"
            >
              {cta.label}
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
