import HomePage from "./components/home/home-page";
import { caseStudies } from "@/content/site-data";

export const metadata = { alternates: { canonical: "/" } };

const highlights: Record<string, string> = {
  razab: "We organized glass container sets around meal prep, lunch packing and leftover storage.",
  "deansgate-hospital": "We connected treatment information, specialist profiles and prices for patients in Manchester.",
  shazo: "We grouped storage sets by ingredient and kitchen space, from spice jars to countertop containers.",
};

const wordmarks = new Set([
  "cricket-never-stops", "razab", "shazo", "reza-nassab", "deansgate-hospital", "clnq",
  "republic-austin", "simply-ride", "hanover-powersports", "americas-madison", "columbia-powersports", "texas-motor-sports", "guys-outdoor", "mccoy-motorsports", "horn-rapids-rv", "republic-new-braunfels", "americas-nashville", "mid-tenn-powersports",
  "auksales", "lewis-park", "sommet-recovery", "amny", "sr-towing",
]);

const projects = caseStudies.map(({ slug, project, industry, visualSlug, captureFormat }) => ({
  slug,
  project,
  industry,
  screenshot: visualSlug ? `/project-shots/desktop/${visualSlug}.${captureFormat ?? "png"}` : undefined,
  logo: `${slug}.webp`,
  wordmark: wordmarks.has(slug),
  feature: highlights[slug],
}));

export default function Home() {
  return <HomePage projects={projects} />;
}
