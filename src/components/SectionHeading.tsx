export default function SectionHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-2 text-primary" aria-hidden>
        <span className="h-px w-10 bg-primary/60" />
        <span className="h-1.5 w-1.5 rotate-45 bg-primary" />
        <span className="h-px w-10 bg-primary/60" />
      </div>
      {intro && <p className="mt-3 text-ink/70">{intro}</p>}
    </div>
  );
}
