"use client";

import { useState } from "react";
import { formatPKR, labels, site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

/** Menu for restaurants/cafés, Services for salons. Categories become tabs. */
export default function Menu() {
  const { menu } = site;
  const [active, setActive] = useState(0);
  const category = menu.categories[active];

  return (
    <section id="menu" className="bg-surface px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow={labels.menu} title={menu.heading} intro={menu.intro} />

        <div
          role="tablist"
          aria-label={`${labels.menu} categories`}
          className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {menu.categories.map((c, i) => (
            <button
              key={c.name}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition ${
                i === active ? "bg-primary text-primary-text shadow" : "border border-primary/25 bg-bg text-ink/80 hover:border-primary hover:text-primary"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <ul role="tabpanel" className="grid gap-x-10 gap-y-1 rounded-3xl border border-primary/15 bg-bg p-4 shadow-xl shadow-black/30 sm:p-8 md:grid-cols-2">
          {category.items.map((item) => (
            <li key={item.name} className="border-b border-ink/10 py-4 last:border-0 md:[&:nth-last-child(2):nth-child(odd)]:border-0">
              <div className="flex items-baseline gap-3">
                <h3 className="font-semibold">
                  {item.name}
                  {item.tag && (
                    <span className="ml-2 rounded-full bg-primary/15 px-2 py-0.5 align-middle text-[11px] font-semibold uppercase tracking-wide text-accent">
                      {item.tag}
                    </span>
                  )}
                </h3>
                <span className="flex-1 border-b border-dotted border-ink/25" aria-hidden />
                <span className="whitespace-nowrap font-semibold text-primary">
                  {item.priceNote && <span className="mr-1 text-xs font-normal text-ink/60">{item.priceNote}</span>}
                  {formatPKR(item.price)}
                </span>
              </div>
              {item.description && <p className="mt-1 text-sm text-ink/65">{item.description}</p>}
            </li>
          ))}
        </ul>

        {menu.footnote && <p className="mt-6 text-center text-sm text-ink/65">{menu.footnote}</p>}
      </div>
    </section>
  );
}
