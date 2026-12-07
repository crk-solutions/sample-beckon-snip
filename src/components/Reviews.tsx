import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-accent" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 20 20" fill={i < rating ? "currentColor" : "none"} stroke="currentColor" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-surface px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Reviews" title={site.type === "salon" ? "What our clients say" : "What our guests say"} />
        <div className="grid gap-5 md:grid-cols-3">
          {site.reviews.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-3xl border border-primary/15 bg-bg p-6 shadow-xl shadow-black/30">
              <Stars rating={r.rating} />
              <blockquote className="mt-4 flex-1 leading-relaxed text-ink/85">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-semibold">{r.name}</span>
                {r.source && <span className="text-ink/55"> · {r.source}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
        {site.reviewsNote && <p className="mt-6 text-center text-xs text-ink/50">{site.reviewsNote}</p>}
        {site.social.googleReviews && (
          <p className="mt-8 text-center">
            <a href={site.social.googleReviews} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">
              Read more reviews on Google →
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
