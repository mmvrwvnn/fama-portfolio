/**
 * SITE CONFIG — the single place for identity, navigation and contact details.
 *
 * FAMA has no approved brand identity yet: no logo, no confirmed tagline, no
 * verified contact details. Everything marked `placeholder: true` (or with a
 * `...Placeholder` flag) is temporary and must be replaced before launch.
 * Nothing here should be presented to a visitor as confirmed company information.
 */
export const siteConfig = {
  brand: {
    name: "FAMA",
    descriptor: "Creative Media Studio",
    // No approved tagline exists yet. Leave null: nothing is rendered.
    tagline: null,
  },

  nav: [
    { label: "Work", href: "/work", to: "/work", index: "02" },
    { label: "Studio", href: "#studio", index: "03" },
    { label: "Services", href: "#services", index: "04" },
    { label: "Behind", href: "#behind", index: "05" },
    { label: "Contact", href: "#contact", index: "06" },
  ],

  hero: {
    eyebrow: "Creative media studio",
    // Temporary hero copy supplied by FAMA (not final brand copy).
    headline: ["STORIES MADE", "TO MOVE."],
    support: "We turn ideas into visual experiences that people remember.",
    primaryCta: { label: "Selected work", href: "#work" },
    secondaryCta: { label: "Start a project", href: "#contact" },
    disciplines: ["Design", "Film", "Photography", "Digital"],
  },

  media: {
    // Swap these two files to change the hero without touching a component.
    showreel: "videos/fama-showreel-placeholder.mp4",
    poster: "images/hero-poster.jpg",
    // Set to true once a real showreel is in place: hides the "pending" label.
    hasRealShowreel: false,
    pendingNote: "Showreel pending",
  },

  studio: {
    label: "The Studio",
    statement:
      "A creative media studio for work that has to be felt, not just seen.",
    paragraphs: [
      "FAMA is a creative media studio working across design, photography, film and digital. We build the visual language a brand lives in: how it looks, how it moves, and how it sounds when it speaks.",
      "Every project starts the same way — with the story we are trying to tell and the person we are telling it to. Craft follows the idea, not the other way round.",
    ],
    principles: [
      {
        title: "Idea first",
        body: "The concept decides the frame, the type, the cut. Never the other way around.",
      },
      {
        title: "Craft in the details",
        body: "Light, pacing, kerning, silence. The small decisions are the work.",
      },
      {
        title: "Built to move",
        body: "Made for the places people actually watch: feeds, screens, rooms.",
      },
    ],
    image: "images/studio-01-placeholder.jpg",
    imageCaption: "Studio — placeholder image",
    // Positioning line, provisional.
    positioning: "Design · Film · Photography · Digital",
  },

  contact: {
    headline: ["LET'S MAKE", "SOMETHING."],
    support: "Tell us what you're making. We'll tell you how we'd shoot it.",
    // PLACEHOLDER — FAMA has not confirmed a contact address.
    email: "hello@fama.example",
    emailPlaceholder: true,
    // PLACEHOLDER — city is assumed, not verified.
    location: "Alexandria, Egypt",
    locationPlaceholder: true,
    note: "Contact details are placeholders — replace them in src/data/siteConfig.js.",
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} FAMA`,
    // Shown so nobody mistakes the demo site for a live launch.
    notice: "Placeholder build — brand, work and contact details are temporary.",
  },

  seo: {
    title: "FAMA — Creative Media Studio",
    description:
      "FAMA is a creative media studio working across design, photography, film and digital. Placeholder site: brand, work and contact details are temporary.",
  },
};

export const sectionNumbers = {
  work: "02",
  studio: "03",
  services: "04",
  behind: "05",
  contact: "06",
};
