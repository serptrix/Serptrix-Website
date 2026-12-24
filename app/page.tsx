import HomePage from "./components/home/home-page";
import { caseStudies } from "@/content/site-data";

export const metadata = { alternates: { canonical: "/" } };

const highlights: Record<string, string> = {
  razab: "We organized glass container sets around meal prep, lunch packing and leftover storage.",
  "deansgate-hospital": "We connected treatment information, specialist profiles and prices for patients in Manchester.",
  shazo: "We grouped storage sets by ingredient and kitchen space, from spice jars to countertop containers.",
};

const wordmarks = new Set(["cricket-never-stops", "razab", "shazo", "reza-nassab", "deansgate-hospital", "clnq"]);

const projects = caseStudies.map(({ slug, project, domain, industry, visualSlug, captureFormat }) => ({
  slug,
  project,
  domain,
  industry,
  screenshot: `/project-shots/desktop/${visualSlug}.${captureFormat ?? "png"}`,
  logo: wordmarks.has(slug) ? `${slug}.webp` : undefined,
  feature: highlights[slug],
}));

export default function Home() {
  return <HomePage projects={projects} />;
}
