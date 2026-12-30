/**
 * CATEGORIES — the four confirmed service groups, presented as the way into the
 * work. The homepage lists these; each one opens /work/category/:slug.
 * Copy and covers are placeholders, like everything else in this build.
 */
import { projects } from "./projects";

export const categories = [
  {
    slug: "creative-design",
    index: "01",
    title: "Creative & Design",
    short: "Identity, type, print",
    description:
      "Identity systems, marks and layout: the visual language a brand is recognised by, built to hold up everywhere it lands.",
    cover: "images/category-01-placeholder.jpg",
  },
  {
    slug: "media-production",
    index: "02",
    title: "Media Production",
    short: "Stills, film, coverage",
    description:
      "Photography and film made on set, on location and in the room where it happens — the coverage that carries a story.",
    cover: "images/category-02-placeholder.jpg",
  },
  {
    slug: "digital-marketing",
    index: "03",
    title: "Digital & Marketing",
    short: "Feed, campaign, content",
    description:
      "Content built for the feed and the campaign: planned, produced, published and kept moving.",
    cover: "images/category-03-placeholder.jpg",
  },
  {
    slug: "digital-experiences",
    index: "04",
    title: "Digital Experiences",
    short: "Sites, interfaces",
    description:
      "Sites and interfaces designed with the same editorial eye as the films, and built to stay fast.",
    cover: "images/category-04-placeholder.jpg",
  },
];

export const getCategory = (slug) => categories.find((category) => category.slug === slug);

export const projectsInCategory = (slug) =>
  projects.filter((project) => project.categorySlug === slug);

export const getNextCategory = (slug) => {
  const index = categories.findIndex((category) => category.slug === slug);
  if (index === -1) return null;
  return categories[(index + 1) % categories.length];
};
