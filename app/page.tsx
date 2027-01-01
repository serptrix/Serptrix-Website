import HomePage from "./components/home/home-page";
import { caseStudies } from "@/content/site-data";

export const metadata = { alternates: { canonical: "/" } };

const highlights: Record<string, string> = {
  "cricket-never-stops": "We organized bats, protective gear and kit so cricketers can move from comparing equipment to ordering online.",
  "deansgate-hospital": "We connected treatment information, specialist profiles and prices for patients in Manchester.",
  "lewis-park": "We connected room, size, style and material filters so shoppers can find a rug that fits the space.",
};

const wordmarks = new Set([
  "cricket-never-stops", "reza-nassab", "deansgate-hospital", "clnq", "horn-rapids-rv",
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
