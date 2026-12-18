import { InteriorHero } from "@/app/components/primary-header";

export const metadata = { title: "Terms and Conditions", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <>
      <InteriorHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
        eyebrow="LEGAL"
        title="Website terms,"
        accent="in plain language."
        copy="How to use the Serptrix website and its published content."
      />
      <article className="legal-copy shell">
        <h2>Using this website</h2>
        <p>Our pages describe Serptrix services and selected client projects. Sending an inquiry does not create a services agreement. Project work starts after scope, timing and fees are agreed in writing.</p>
        <h2>Intellectual property</h2>
        <p>Serptrix branding, writing and original site design may not be reproduced without permission. Client names and marks belong to their respective owners.</p>
        <h2>External websites</h2>
        <p>Links to client websites and scheduling services take you to sites operated by their respective owners. Their content and terms apply there.</p>
      </article>
    </>
  );
}
