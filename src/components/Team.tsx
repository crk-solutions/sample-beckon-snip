import Image from "next/image";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

export default function Team() {
  const { team } = site;
  return (
    <section id="team" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Our team" title={team.heading} intro={team.intro} />
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {team.members.map((m) => (
            <li key={m.name} className="group overflow-hidden rounded-3xl border border-primary/15 bg-surface">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={m.image}
                  alt={`${m.name}, ${m.role}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="font-display text-lg font-bold leading-snug">{m.name}</h3>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary">{m.role}</p>
                {m.bio && <p className="mt-2 text-sm text-ink/65">{m.bio}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
