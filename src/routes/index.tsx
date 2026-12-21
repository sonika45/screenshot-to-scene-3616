import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "../components/portfolio/Portfolio";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Sonika Khatri | Aspiring AI & Machine Learning Engineer" },
    { name: "description", content: "Explore Sonika Khatri’s Python and machine learning projects, internship experience and journey as a computer science student in Nepal." },
    { property: "og:title", content: "Sonika Khatri | Curiosity, Code & AI" },
    { property: "og:description", content: "A personal portfolio of machine learning projects and practical learning by Sonika Khatri." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <Portfolio />;
}
