import Image from "next/image";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

function Photo({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <div className="relative aspect-[3/4] overflow-hidden">
      <Image src={src} alt={alt} fill sizes="(min-width: 768px) 17vw, 50vw" className="object-cover" />
      <span
        className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] ${
          label === "After" ? "bg-primary text-primary-text" : "bg-black/70 text-white"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export default function BeforeAfter() {
  const { beforeAfter } = site;
  return (
    <section id="before-after" className="bg-surface px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Transformations" title={beforeAfter.heading} intro={beforeAfter.intro} />
        <div className="grid gap-6 md:grid-cols-3">
          {beforeAfter.items.map((item) => (
            <figure key={item.title} className="overflow-hidden rounded-3xl border border-primary/15 bg-bg shadow-xl shadow-black/30">
              <div className="grid grid-cols-2 gap-px bg-primary/30">
                <Photo src={item.before} alt={`${item.title}: before (sample photo)`} label="Before" />
                <Photo src={item.after} alt={`${item.title}: after (sample photo)`} label="After" />
              </div>
              <figcaption className="p-5">
                <p className="font-display text-lg font-bold">{item.title}</p>
                {item.caption && <p className="mt-1 text-sm text-ink/65">{item.caption}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
        {beforeAfter.note && <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-ink/50">{beforeAfter.note}</p>}
      </div>
    </section>
  );
}
