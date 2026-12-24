"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CaseStudy } from "@/content/site-data";

const options = [
  "All",
  "Powersports",
  "Marine & RV",
  "Healthcare",
  "Ecommerce",
  "Professional Services",
  "Automotive",
  "Education & Media",
  "Paid Social",
] as const;

function matchesFilter(item: CaseStudy, filter: (typeof options)[number]) {
  if (filter === "All") return true;
  if (filter === "Powersports") return /powersports|motorcycle/i.test(item.industry);
  if (filter === "Marine & RV") return /marine|RV retail/i.test(item.industry);
  if (filter === "Healthcare") return /hospital|clinic|specialist practice/i.test(item.industry);
  if (filter === "Professional Services") return /consulting|repair|roadside/i.test(item.industry);
  if (filter === "Ecommerce") return /ecommerce/i.test(item.industry);
  if (filter === "Automotive") return /dealership|repair|roadside|retail|powersports/i.test(item.industry);
  if (filter === "Education & Media") return /education|media/i.test(item.industry);
  if (filter === "Paid Social") {
    return item.services.some((service) =>
      /Meta Ads|Social Media Marketing|Performance Marketing/.test(service),
    );
  }
  return false;
}

export function CaseLibrary({ items }: { items: CaseStudy[] }) {
  const [filter, setFilter] = useState<(typeof options)[number]>("All");
  const shown = useMemo(() => items.filter((item) => matchesFilter(item, filter)), [filter, items]);

  return (
    <>
      <div className="case-filters" role="group" aria-label="Filter case studies">
        {options.map((option) => (
          <button key={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>
            {option}
          </button>
        ))}
      </div>
      <div className="case-library" aria-live="polite">
        {shown.map((item, index) => (
          <article key={item.slug}>
            <div className={`library-visual lv-${index}`} aria-label={`${item.project} project identity`}>
              {item.visualSlug || item.mobileVisualSlug ? (
                <picture>
                  {item.visualSlug && item.mobileVisualSlug && <source media="(max-width: 640px)" srcSet={`/project-shots/mobile/${item.mobileVisualSlug}.${item.captureFormat ?? "png"}`} />}
                  <img src={`/project-shots/${item.visualSlug ? "desktop" : "mobile"}/${item.visualSlug ?? item.mobileVisualSlug}.${item.captureFormat ?? "png"}`} alt={`${item.project} ${item.capturePage ?? "homepage hero"}`} loading="lazy" />
                </picture>
              ) : (
                <div className="library-brand"><img src={`/client-logos/${item.slug}.webp`} alt="" loading="lazy" /><strong>{item.project}</strong></div>
              )}
              <span>{item.industry}</span>
            </div>
            <div>
              <p>
                {item.industry} / CLIENT PROJECT
              </p>
              <h2>{item.project}</h2>
              <h3>{item.challenge}</h3>
              <p>{item.services.join(" · ")}</p>
              <small>{item.result}</small>
              <Link href={`/case-studies/${item.slug}`}>
                View project overview <b>↗</b>
              </Link>
              <a href={`https://${item.domain}`} target="_blank" rel="noreferrer">Visit {item.domain} ↗</a>
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 && (
        <div className="empty-state">
          <h2>No matching studies are published yet.</h2>
          <p>Try another filter or discuss a similar challenge with our team.</p>
          <div className="empty-actions">
            <button type="button" className="btn btn-quiet" onClick={() => setFilter("All")}>
              Clear filters
            </button>
            <Link className="btn btn-primary" href="/contact">
              Discuss your project <span>↗</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
