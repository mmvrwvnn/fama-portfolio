/**
 * PROJECTS — all project content lives here. Components read this array only,
 * so adding a project means adding an object, never editing a component.
 *
 * Everything in this file is PLACEHOLDER demo content: no client work exists yet.
 * Each entry carries `isPlaceholder: true`, which renders the "Placeholder" tag.
 * Replace cover/portrait/detail/gallery paths with real media and set
 * isPlaceholder to false when the project is real and approved.
 *
 * Fields:
 *   slug         URL segment for /work/:slug
 *   title        project name
 *   category     one of the confirmed service names
 *   categorySlug the group it belongs to, see src/data/categories.js
 *   year         string
 *   client       null until a client name is approved for publication
 *   summary      one line, used on cards and the detail header
 *   description  paragraphs for the detail page
 *   cover        16:9 image, path relative to /public
 *   portrait     4:5 image, used for the narrow editorial cards
 *   detail       16:9 image, used inside the case study
 *   gallery      extra images, any crop
 *   video        path to a real project film, or null
 *   previewVideo optional silent loop played on card hover
 *   credits      optional key/value rows
 */
export const projects = [
  {
    slug: "placeholder-01",
    categorySlug: "creative-design",
    title: "Northbound",
    category: "Branding",
    year: "2026",
    client: null,
    summary:
      "A placeholder identity case study: mark, type system and a visual language built to travel.",
    description: [
      "This entry exists to show how a branding project reads on the site. It holds the space that a real identity system will occupy: a mark, a palette, a type hierarchy and the rules that keep them consistent.",
      "Replace the copy in src/data/projects.js and drop the real images into public/images. No component needs to change.",
    ],
    cover: "images/work-01-cover-placeholder.jpg",
    portrait: "images/work-01-portrait-placeholder.jpg",
    detail: "images/work-01-detail-placeholder.jpg",
    gallery: ["images/work-01-portrait-placeholder.jpg", "images/work-09-cover-placeholder.jpg"],
    video: null,
    previewVideo: "videos/work-preview-01-placeholder.mp4",
    credits: [
      { label: "Role", value: "Placeholder" },
      { label: "Scope", value: "Identity, art direction" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "placeholder-02",
    categorySlug: "media-production",
    title: "Salt & Static",
    category: "Photography",
    year: "2026",
    client: null,
    summary:
      "Placeholder stills series: hard light, wet surfaces and a palette pulled toward the dark.",
    description: [
      "A photography entry, laid out the way a real series would be: one lead frame, then the sequence.",
      "The images here are generated placeholders, not photographs. Swap them for the real set when it exists.",
    ],
    cover: "images/work-02-cover-placeholder.jpg",
    portrait: "images/work-02-portrait-placeholder.jpg",
    detail: "images/work-02-detail-placeholder.jpg",
    gallery: ["images/work-05-cover-placeholder.jpg", "images/work-02-portrait-placeholder.jpg"],
    video: null,
    previewVideo: null,
    credits: [{ label: "Role", value: "Placeholder" }],
    isPlaceholder: true,
  },
  {
    slug: "placeholder-03",
    categorySlug: "media-production",
    title: "After Hours",
    category: "Videography",
    year: "2025",
    client: null,
    summary:
      "A placeholder film entry: night footage, slow cuts and a score that carries the room.",
    description: [
      "This is what a film project looks like on the page — a cover frame, the film itself, and a short note on the approach.",
      "Until a real film is attached, the film block renders as a marked placeholder frame rather than a broken player.",
    ],
    cover: "images/work-03-cover-placeholder.jpg",
    portrait: "images/work-03-portrait-placeholder.jpg",
    detail: "images/work-03-detail-placeholder.jpg",
    gallery: ["images/work-07-cover-placeholder.jpg", "images/work-03-portrait-placeholder.jpg"],
    video: null,
    previewVideo: "videos/work-preview-02-placeholder.mp4",
    credits: [
      { label: "Role", value: "Placeholder" },
      { label: "Format", value: "Film, 16:9" },
    ],
    isPlaceholder: true,
  },
  {
    slug: "placeholder-04",
    categorySlug: "creative-design",
    title: "Paper Architecture",
    category: "Graphic Design",
    year: "2025",
    client: null,
    summary:
      "Placeholder print work: a poster series where structure does the talking.",
    description: [
      "Print and layout work, shown the way it should be seen: large, with room around it.",
      "Placeholder copy stands in for the real project story.",
    ],
    cover: "images/work-04-cover-placeholder.jpg",
    portrait: "images/work-04-portrait-placeholder.jpg",
    detail: "images/work-04-detail-placeholder.jpg",
    gallery: ["images/work-06-cover-placeholder.jpg", "images/work-04-portrait-placeholder.jpg"],
    video: null,
    previewVideo: null,
    credits: [{ label: "Role", value: "Placeholder" }],
    isPlaceholder: true,
  },
  {
    slug: "placeholder-05",
    categorySlug: "digital-marketing",
    title: "Field Notes",
    category: "Content Creation",
    year: "2025",
    client: null,
    summary:
      "Placeholder content series: one idea, cut six ways across feed, story and film.",
    description: [
      "A content entry: the plan, the shoot day, the edit, the rollout.",
      "Placeholder copy stands in for the real case study.",
    ],
    cover: "images/work-05-cover-placeholder.jpg",
    portrait: "images/work-05-portrait-placeholder.jpg",
    detail: "images/work-05-detail-placeholder.jpg",
    gallery: ["images/work-02-cover-placeholder.jpg", "images/work-05-portrait-placeholder.jpg"],
    video: null,
    previewVideo: "videos/work-preview-03-placeholder.mp4",
    credits: [{ label: "Role", value: "Placeholder" }],
    isPlaceholder: true,
  },
  {
    slug: "placeholder-06",
    categorySlug: "media-production",
    title: "Slow Motion",
    category: "Event Coverage",
    year: "2025",
    client: null,
    summary:
      "Placeholder event coverage: the room, the light, the moments between the moments.",
    description: [
      "Event coverage, told as a sequence instead of an album.",
      "Placeholder copy stands in for the real event story.",
    ],
    cover: "images/work-06-cover-placeholder.jpg",
    portrait: "images/work-06-portrait-placeholder.jpg",
    detail: "images/work-06-detail-placeholder.jpg",
    gallery: ["images/work-03-cover-placeholder.jpg", "images/work-06-portrait-placeholder.jpg"],
    video: null,
    previewVideo: null,
    credits: [{ label: "Role", value: "Placeholder" }],
    isPlaceholder: true,
  },
  {
    slug: "placeholder-07",
    categorySlug: "digital-experiences",
    title: "Quiet Type",
    category: "Web Design",
    year: "2024",
    client: null,
    summary:
      "A placeholder web project: editorial pacing on a small screen, motion kept quiet.",
    description: [
      "A web design entry: structure, type, motion and the reasoning behind them.",
      "Placeholder copy stands in for the real write-up.",
    ],
    cover: "images/work-07-cover-placeholder.jpg",
    portrait: "images/work-07-portrait-placeholder.jpg",
    detail: "images/work-07-detail-placeholder.jpg",
    gallery: ["images/work-04-cover-placeholder.jpg", "images/work-07-portrait-placeholder.jpg"],
    video: null,
    previewVideo: null,
    credits: [{ label: "Role", value: "Placeholder" }],
    isPlaceholder: true,
  },
  {
    slug: "placeholder-08",
    categorySlug: "digital-marketing",
    title: "Signal Bloom",
    category: "Digital Marketing & Ads",
    year: "2024",
    client: null,
    summary:
      "Placeholder campaign work: one visual system, built to survive a hundred placements.",
    description: [
      "Campaign work: the system, the variants, the numbers nobody invented.",
      "Placeholder copy stands in for the real campaign write-up. No results or statistics are shown because none are verified.",
    ],
    cover: "images/work-08-cover-placeholder.jpg",
    portrait: "images/work-08-portrait-placeholder.jpg",
    detail: "images/work-08-detail-placeholder.jpg",
    gallery: ["images/work-01-cover-placeholder.jpg", "images/work-08-portrait-placeholder.jpg"],
    video: null,
    previewVideo: "videos/work-preview-01-placeholder.mp4",
    credits: [{ label: "Role", value: "Placeholder" }],
    isPlaceholder: true,
  },
  {
    slug: "placeholder-10",
    title: "Meridian",
    category: "Web Design",
    categorySlug: "digital-experiences",
    year: "2024",
    client: null,
    summary:
      "A placeholder site build: one page, long scroll, type doing the work.",
    description: [
      "A second web entry, so the Digital Experiences category reads as a body of work rather than a single item.",
      "Placeholder copy stands in for the real write-up. Swap the images and this object, no component changes.",
    ],
    cover: "images/work-10-cover-placeholder.jpg",
    portrait: "images/work-10-portrait-placeholder.jpg",
    detail: "images/work-10-detail-placeholder.jpg",
    gallery: ["images/work-07-cover-placeholder.jpg", "images/work-10-portrait-placeholder.jpg"],
    video: null,
    previewVideo: null,
    credits: [{ label: "Role", value: "Placeholder" }],
    isPlaceholder: true,
  },
  {
    slug: "placeholder-09",
    categorySlug: "digital-marketing",
    title: "Second Light",
    category: "Social Media Management",
    year: "2024",
    client: null,
    summary:
      "Placeholder social work: a year of posts that looked like they belonged together.",
    description: [
      "Social management shown as art direction at volume.",
      "Placeholder copy stands in for the real account story.",
    ],
    cover: "images/work-09-cover-placeholder.jpg",
    portrait: "images/work-09-portrait-placeholder.jpg",
    detail: "images/work-09-detail-placeholder.jpg",
    gallery: ["images/work-08-cover-placeholder.jpg", "images/work-09-portrait-placeholder.jpg"],
    video: null,
    previewVideo: null,
    credits: [{ label: "Role", value: "Placeholder" }],
    isPlaceholder: true,
  },
];

/**
 * Behind-the-scenes gallery. Items are either a still ({ src }) or a clip
 * ({ video, poster }); the gallery renders both, and a clip degrades to its
 * poster for visitors who prefer reduced motion.
 * Every file here is a placeholder.
 */
export const behindScenes = [
  {
    src: "images/behind-01-placeholder.jpg",
    caption: "On set — placeholder still",
    span: "wide",
  },
  {
    video: "videos/bts-01-placeholder.mp4",
    poster: "images/bts-01-poster.jpg",
    caption: "Camera prep — placeholder clip",
    span: "wide",
  },
  {
    src: "images/behind-02-placeholder.jpg",
    caption: "Lighting test — placeholder still",
    span: "tall",
  },
  {
    video: "videos/bts-02-placeholder.mp4",
    poster: "images/bts-02-poster.jpg",
    caption: "Lens pull — placeholder clip",
    span: "tall",
  },
  {
    src: "images/behind-03-placeholder.jpg",
    caption: "Edit room — placeholder still",
    span: "tall",
  },
  {
    video: "videos/bts-03-placeholder.mp4",
    poster: "images/bts-03-poster.jpg",
    caption: "Edit bay — placeholder clip",
    span: "wide",
  },
  {
    src: "images/behind-04-placeholder.jpg",
    caption: "Studio floor — placeholder still",
    span: "wide",
  },
  {
    src: "images/behind-05-placeholder.jpg",
    caption: "Colour pass — placeholder still",
    span: "tall",
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return null;
  return projects[(i + 1) % projects.length];
};
