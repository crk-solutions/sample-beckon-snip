import Image from "next/image";
import { labels, site, whatsappLink } from "@/lib/site";

export default function Hero() {
  const { hero } = site;
  return (
    <section id="top" className="relative flex min-h-[88svh] items-end overflow-hidden text-white md:items-center">
      <Image
        src={hero.image}
        alt={`${site.name} in ${site.locality}`}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-28 sm:px-6 md:pb-0">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{site.locality}</p>
        <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
          {hero.heading}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-white/85">{hero.subheading}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {site.sections.menu && (
            <a
              href="#menu"
              className="rounded-full bg-primary px-7 py-3.5 text-center font-semibold text-primary-text shadow-lg transition hover:opacity-90"
            >
              {hero.primaryButton || labels.menuCta}
            </a>
          )}
          <a
            href={site.sections.booking ? "#booking" : whatsappLink()}
            {...(!site.sections.booking && { target: "_blank", rel: "noopener noreferrer" })}
            className="rounded-full border border-primary/80 px-7 py-3.5 text-center font-semibold text-white backdrop-blur-sm transition hover:bg-primary hover:text-primary-text"
          >
            {hero.secondaryButton || labels.order}
          </a>
        </div>
      </div>
    </section>
  );
}
