"use client";

import { useEffect, useRef } from "react";
import { injectServicesMegaMenu } from "@/app/components/services-mega-menu";
import { homeMarkup } from "./home-markup";
import { motion } from "./home-motion";
import "./home.css";
import "./home-overrides.css";

const socFix = `
.srx-home-root .soc{display:flex!important;flex-wrap:nowrap!important;align-items:center;gap:10px;width:max-content;max-width:100%}
.srx-home-root .soc a{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 44px;width:44px!important;height:44px!important;padding:0!important;margin:0!important;line-height:0!important;box-sizing:border-box}
.srx-home-root .soc a svg{display:block!important;width:22px!important;height:22px!important;max-width:none!important;margin:0!important;flex-shrink:0;overflow:visible}
@media(max-width:900px){.srx-home-root .soc{flex-wrap:nowrap!important;gap:8px}.srx-home-root .soc a{flex:0 0 40px;width:40px!important;height:40px!important}.srx-home-root .soc a svg{width:20px!important;height:20px!important}}
`;

export type HomeProject = {
  slug: string;
  project: string;
  industry: string;
  screenshot?: string;
  wordmark: boolean;
  logo: string;
  feature?: string;
};

function projectList(projects: HomeProject[]) {
  const featured = projects.filter((item) => item.feature);
  const others = projects.filter((item) => !item.feature);

  return `
    <div class="gr">
      ${featured.map(({ slug, project, industry, screenshot, feature }) => `
        <article class="pa pl s4 r wk">
          <div class="img" style="min-height:250px;overflow:hidden">
            <img src="${screenshot}" alt="${project} homepage" loading="lazy" style="width:100%;height:250px;object-fit:cover;object-position:top">
          </div>
          <div class="tx">
            <span class="k">${industry}</span>
            <h3 style="font-size:24px;margin-top:8px">${project}</h3>
            <p>${feature}</p>
            <a href="/case-studies/${slug}">View project ↗</a>
          </div>
        </article>`).join("")}
    </div>
    <nav class="project-directory" aria-label="More case studies">
      ${others.map(({ slug, project, industry, screenshot, logo }) => `
        <a href="/case-studies/${slug}">
          <img loading="lazy" class="${screenshot ? "project-shot" : "project-brand"}" src="${screenshot ?? `/client-logos/${logo}`}" alt="" width="84" height="60">
          <span><strong>${project}</strong><small>${industry}</small></span>
          <span aria-hidden="true">↗</span>
        </a>`).join("")}
    </nav>
    <p style="margin-top:28px"><a href="/case-studies">Explore all ${projects.length} case studies ↗</a></p>`;
}

const clientLogoSection = (projects: HomeProject[]) => `
<section class="client-logo-section" aria-label="Clients and credentials">
  <div class="w">
    <div class="client-logo-heading">
      <div><p class="k">Clients and credentials</p><h2>Client case studies</h2><p>Website design, development, optimization, SEO and ecommerce marketing across retail, healthcare, marine and RV, publishing and professional services.</p></div>
      <div class="client-logo-controls" aria-label="Carousel controls">
        <button type="button" data-client-logo-prev aria-label="Show previous client logos">←</button>
        <button type="button" data-client-logo-next aria-label="Show next client logos">→</button>
      </div>
    </div>
    <div class="client-logo-carousel" role="region" aria-label="Client website logos">
      <ul class="client-logo-track" tabindex="0">
        ${projects.map(({ project: name, logo, slug, wordmark }) => {
          const imageUrl = `/client-logos/${logo}`;

          return `<li><a${wordmark ? ' class="client-logo-wordmark"' : ""} href="/case-studies/${slug}" aria-label="View ${name} case study"><img src="${imageUrl}" alt="" width="${wordmark ? 132 : 44}" height="44" loading="lazy"><span>${name}</span></a></li>`;
        }).join("")}
      </ul>
    </div>
  </div>
</section>`;

const clientLogoCss = `
.srx-home-root .client-logo-section{margin-top:12px;padding-block:48px;background:rgba(9,16,95,.045)}
.srx-home-root .client-logo-heading{display:flex;align-items:end;justify-content:space-between;gap:28px;margin-bottom:25px}
.srx-home-root .client-logo-heading h2{margin:10px 0 8px;color:#09105f;font:650 clamp(24px,3vw,38px)/1.1 Schibsted Grotesk,sans-serif}
.srx-home-root .client-logo-heading p:last-child{max-width:720px;margin:0;color:#667089;font-size:14px;line-height:1.6}
.srx-home-root .client-logo-controls{display:flex;flex:0 0 auto;gap:8px}
.srx-home-root .client-logo-controls button{display:grid;place-items:center;width:44px;height:44px;border:1px solid rgba(9,16,95,.18);border-radius:50%;background:#fff;color:#09105f;font-size:20px;cursor:pointer}
.srx-home-root .client-logo-controls button:hover{background:#fbbc03;border-color:#fbbc03}
.srx-home-root .client-logo-controls button:focus-visible,.srx-home-root .client-logo-track:focus-visible{outline:3px solid #fbbc03;outline-offset:3px}
.srx-home-root .client-logo-carousel{overflow:hidden}
.srx-home-root .client-logo-track{display:flex;gap:14px;overflow-x:auto;padding:5px 2px 14px;margin:0;list-style:none;scroll-behavior:smooth;scroll-snap-type:x mandatory;scrollbar-width:thin;scrollbar-color:rgba(9,16,95,.25) transparent}
.srx-home-root .client-logo-track li{flex:0 0 clamp(175px,20vw,232px);scroll-snap-align:start}
.srx-home-root .client-logo-track a{display:flex;min-height:104px;align-items:center;gap:14px;padding:18px;border:1px solid rgba(9,16,95,.1);border-radius:16px;background:#fff;color:#09105f;box-shadow:0 8px 25px rgba(9,16,95,.045);transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease}
.srx-home-root .client-logo-track a:hover{transform:translateY(-3px);border-color:rgba(9,16,95,.28);box-shadow:0 14px 30px rgba(9,16,95,.1)}
.srx-home-root .client-logo-track img{display:block;flex:0 0 44px;width:44px;height:44px;object-fit:contain}
.srx-home-root .client-logo-track span{font:650 13px/1.35 Schibsted Grotesk,sans-serif}
.srx-home-root .client-logo-track .client-logo-wordmark{flex-direction:column;justify-content:center;gap:6px;text-align:center}
.srx-home-root .client-logo-track .client-logo-wordmark img{flex:none;width:132px;max-width:100%}
@media(max-width:680px){.srx-home-root .client-logo-section{padding-block:34px}.srx-home-root .client-logo-heading{align-items:flex-start;gap:16px}.srx-home-root .client-logo-heading>div:first-child{min-width:0}.srx-home-root .client-logo-heading h2{font-size:clamp(23px,7vw,31px)}.srx-home-root .client-logo-heading p:last-child{font-size:12px}.srx-home-root .client-logo-controls{gap:6px}.srx-home-root .client-logo-controls button{width:38px;height:38px;font-size:18px}.srx-home-root .client-logo-track{gap:10px}.srx-home-root .client-logo-track li{flex-basis:68%}.srx-home-root .client-logo-track a{min-height:90px;padding:14px}}
@media(prefers-reduced-motion:reduce){.srx-home-root .client-logo-track{scroll-behavior:auto}.srx-home-root .client-logo-track a{transition:none}}
`;



export default function HomePage({ projects }: { projects: HomeProject[] }) {
  const portfolio = homeMarkup
    .replace("<!--CLIENT_LOGOS-->", () => clientLogoSection(projects))
    .replace("<!--PROJECT_LIST-->", () => projectList(projects));
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = rootRef.current;
    const root = container?.querySelector(".pgx") as HTMLElement | null;
    const section = container?.querySelector(".client-logo-section") as HTMLElement | null;
    const track = section?.querySelector(".client-logo-track") as HTMLElement | null;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const styleElement = document.createElement("style");
    styleElement.textContent = clientLogoCss;
    document.head.append(styleElement);
    let pauseUntil = 0;

    const autoAdvance = () => {
      if (!track || !section || reduceMotion || document.hidden || section.matches(":hover") || section.contains(document.activeElement) || Date.now() < pauseUntil) return;
      const sectionBounds = section.getBoundingClientRect();
      if (sectionBounds.bottom <= 0 || sectionBounds.top >= window.innerHeight) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 4) return;
      const firstCard = track.querySelector("li");
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 14;
      if (track.scrollLeft >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: (firstCard?.getBoundingClientRect().width ?? 220) + gap, behavior: "smooth" });
      }
    };
    const autoScrollTimer = reduceMotion ? undefined : window.setInterval(autoAdvance, 2800);
    const pauseForTouch = () => { pauseUntil = Date.now() + 6000; };
    track?.addEventListener("pointerdown", pauseForTouch, { passive: true });
    const onCarouselClick = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest<HTMLButtonElement>("[data-client-logo-prev], [data-client-logo-next]");
      if (!button || !track) return;
      pauseUntil = Date.now() + 6000;
      const direction = button.hasAttribute("data-client-logo-next") ? 1 : -1;
      const firstCard = track.querySelector("li");
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 14;
      track.scrollBy({ left: direction * ((firstCard?.getBoundingClientRect().width ?? 220) + gap), behavior: "smooth" });
    };
    window.addEventListener("click", onCarouselClick, true);
    try {
      motion(root);
    } catch {
      // Keep the static homepage visible if motion fails.
    }
    return () => {
      window.removeEventListener("click", onCarouselClick, true);
      if (autoScrollTimer !== undefined) window.clearInterval(autoScrollTimer);
      track?.removeEventListener("pointerdown", pauseForTouch);
      styleElement.remove();
    };
  }, []);

  return (
    <>
      <div
        ref={rootRef}
        className="srx-home-root srx-nav"
        dangerouslySetInnerHTML={{ __html: injectServicesMegaMenu(portfolio) }}
        suppressHydrationWarning
      />
    </>
  );
}
