import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import "./project-overview.css";
import { NotFoundView } from "@/app/components/not-found-view";
import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { StructuredData } from "@/app/components/structured-data";
import { caseStudies } from "@/content/site-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return { robots: { index: false, follow: false } };
  return {
    title: `${study.project} | Project Overview`,
    description: study.summary,
    alternates: { canonical: `/case-studies/${slug}` },
    robots: { index: false, follow: true },
  };
}

function ScreenFrame({ src, alt, domain, height, mobile = false }: { height: number; src: string; alt: string; domain: string; mobile?: boolean }) {
  if (mobile) {
    return (
      <div className="screen-frame screen-frame-mobile">
        <div className="phone-island" aria-hidden="true" />
        <Image src={src} alt={alt} width={390} height={height} style={{ aspectRatio: `${mobile ? 390 : 1200} / ${height}` }} sizes="(max-width: 760px) 78vw, 290px" />
      </div>
    );
  }

  return (
    <div className="screen-frame screen-frame-desktop">
      <div className="browser-bar" aria-hidden="true">
        <span /><span /><span />
        <address>{domain}</address>
      </div>
      <Image src={src} alt={alt} width={1200} height={height} style={{ aspectRatio: `${mobile ? 390 : 1200} / ${height}` }} sizes="(max-width: 760px) 100vw, 75vw" />
    </div>
  );
}

export default async function CaseDetail({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return <NotFoundView />;
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  const ecommerce = study.services.includes("Meta Ads & Marketing");
  const heights = study.captureHeights ?? { desktop: 800, mobile: 800 };
  const captureFormat = study.captureFormat ?? "png";

  return (
    <>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: `${study.project} website and growth project`,
        description: study.summary,
        about: study.services,
        url: `https://${study.domain}`,
      }} />
      <div className="shell crumbs-bar">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Client Projects", href: "/case-studies" }, { label: study.project }]} />
      </div>

      <section className="case-detail-hero case-hero-redesign shell">
        <div className="case-hero-copy">
          <p className="section-index">{study.industry} <span>·</span> SERPTRIX CLIENT PROJECT</p>
          <h1>{study.project}</h1>
          <p className="case-hero-challenge">{study.challenge}</p>
          <div className="case-service-tags" aria-label="Services delivered">
            {study.services.map((service) => <span key={service}>{service}</span>)}
          </div>
          <a className="case-live-link" href={`https://${study.domain}`} target="_blank" rel="noreferrer">
            Visit live website <span aria-hidden="true">↗</span>
          </a>
        </div>
        <aside className="case-hero-stamp" aria-label="Project at a glance">
          <div><span>PROJECT TYPE</span><strong>{ecommerce ? "Ecommerce" : "Business website"}</strong></div>
          <div><span>ENGAGEMENT</span><strong>Design · Build · Grow</strong></div>
          <div><span>CLIENT</span><strong>{study.project}</strong></div>
        </aside>
      </section>

      {(study.visualSlug || study.mobileVisualSlug) && (
        <section className={`case-screenshot-section shell${study.mobileVisualSlug ? " has-mobile-capture" : ""}`} aria-labelledby="case-screens-title">
          <header className="case-screenshot-heading">
            <p className="section-index">THE LIVE EXPERIENCE</p>
            <h2 id="case-screens-title">One website.<br /><span>Two screens.</span></h2>
            <p>{study.capturePage ?? "Homepage"} captures from {study.domain}, shown at desktop and mobile sizes.</p>
          </header>
          <div className="case-screenshot-pair">
            <figure className={`case-screenshot-desktop${study.visualSlug ? "" : " case-capture-pending"}`}>
              <figcaption><span>01</span><strong>Desktop</strong><small>1200 × {heights.desktop}</small></figcaption>
              {study.visualSlug ? <ScreenFrame height={heights.desktop} src={`/project-shots/desktop/${study.visualSlug}.${captureFormat}`} alt={`${study.project} ${study.capturePage ?? "homepage"} on desktop`} domain={study.domain} /> : <div><b>Desktop capture unavailable</b><p>The desktop hero did not finish loading in the captured page.</p></div>}
            </figure>
            {study.mobileVisualSlug ? (
              <figure className="case-screenshot-mobile">
                <figcaption><span>02</span><strong>Mobile</strong><small>390 × {heights.mobile}</small></figcaption>
                <ScreenFrame height={heights.mobile} src={`/project-shots/mobile/${study.mobileVisualSlug}.${captureFormat}`} alt={`${study.project} ${study.capturePage ?? "homepage"} on mobile`} domain={study.domain} mobile />
              </figure>
            ) : (
              <figure className="case-screenshot-mobile case-capture-pending">
                <figcaption><span>02</span><strong>Mobile</strong></figcaption>
                <div><b>Mobile capture unavailable</b><p>The live site did not return a usable mobile screenshot.</p></div>
              </figure>
            )}
          </div>
        </section>
      )}

      <section className="case-context case-overview-redesign shell">
        <aside>
          <span>CLIENT</span><b>{study.project}</b>
          <span>LIVE WEBSITE</span><b><a href={`https://${study.domain}`} target="_blank" rel="noreferrer">{study.domain} ↗</a></b>
          <span>PROJECT TYPE</span><b>{study.industry}</b>
        </aside>
        <article>
          <p className="section-index">THE BRIEF</p>
          <h2>{study.challenge}</h2>
          <p>{study.summary}</p>
        </article>
      </section>

      <section className="case-narrative case-story-redesign dark-section">
        <div className="shell">
          <header><p className="section-index">THE WORK</p><h2>From first impression<br /><span>to next step.</span></h2></header>
          {study.story ? study.story.map(({ heading, body }, index) => (
            <article key={heading}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{heading}</h3><p>{body}</p></div>
            </article>
          )) : (
            <>
              <article><span>01</span><div><h3>Shape the experience</h3><p>We planned the visual system and page structure around the decisions this business needs customers to make. Website design and graphic design establish a consistent presentation across the journey.</p></div></article>
              <article><span>02</span><div><h3>Build for real use</h3><p>The design was developed into a responsive website, with content hierarchy, navigation and calls to action considered across desktop and mobile screen sizes.</p></div></article>
              <article><span>03</span><div><h3>Improve discovery and performance</h3><p>Website optimization and SEO strengthen the experience and its search foundations. {ecommerce ? "Meta advertising and marketing support product discovery and ecommerce campaigns." : "Search work helps relevant customers discover the business and reach the right service information."}</p></div></article>
            </>
          )}
        </div>
      </section>

      <section className="case-scope-redesign shell">
        <div><p className="section-index">SCOPE OF WORK</p><h2>Connected skills.<br /><span>One engagement.</span></h2></div>
        <div className="case-service-tags case-scope-tags">
          {study.services.map((service, index) => <span key={service}><b>{String(index + 1).padStart(2, "0")}</b>{service}</span>)}
        </div>
        <p className="case-evidence-note">We do not publish performance figures without client-approved analytics and attribution.</p>
      </section>

      {study.story && (
        <section className="case-context case-overview-redesign shell" aria-labelledby="case-delivery-title">
          <aside><span>PROJECT DELIVERY</span><b>{study.project}</b></aside>
          <article>
            <h2 id="case-delivery-title">What the live site delivers</h2>
            <p>{study.result}</p>
          </article>
        </section>
      )}

      <section className="next-case next-case-redesign"><div className="shell"><p>MORE CLIENT WORK</p><Link href={`/case-studies/${next.slug}`}>{next.project}<span>↗</span></Link></div></section>
      <section className="small-cta shell"><h2>Planning a similar project?</h2><p>Tell us what your website needs to do better.</p><Link className="btn btn-primary" href="/contact">Discuss your project <span>↗</span></Link></section>
    </>
  );
}
