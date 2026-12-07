import Image from "next/image";
import { site } from "@/lib/site";

export default function About() {
  const { about } = site;
  return (
    <section id="about" className="px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-primary/20 shadow-xl shadow-black/40">
          <Image src={about.image} alt={`Inside ${site.name}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">About us</p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">{about.heading}</h2>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="mt-4 leading-relaxed text-ink/80">
              {p}
            </p>
          ))}
          {about.highlights.length > 0 && (
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm font-medium">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-text">✓</span>
                  {h}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
