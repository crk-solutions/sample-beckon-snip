import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

/** "Book your first visit": simple 3-step section, used instead of reviews. */
export default function FirstVisit() {
  const fv = site.firstVisit;
  if (!fv) return null;
  return (
    <section id="first-visit" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="New here?" title={fv.heading} intro={fv.intro} />
        <ol className="grid gap-5 md:grid-cols-3">
          {fv.steps.map((step, i) => (
            <li key={step.title} className="rounded-3xl border border-primary/15 bg-surface p-6 shadow-xl shadow-black/30">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-text">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/75">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center">
          <a
            href={site.sections.booking ? "#booking" : "#visit"}
            className="inline-block rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-text shadow-lg transition hover:opacity-90"
          >
            {fv.button}
          </a>
        </p>
      </div>
    </section>
  );
}
