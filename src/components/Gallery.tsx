import Image from "next/image";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

export default function Gallery() {
  return (
    <section id="gallery" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Gallery" title={`A look inside ${site.name}`} />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {site.gallery.map((img) => (
            <div key={img.src} className="relative aspect-square overflow-hidden rounded-2xl border border-primary/10">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
