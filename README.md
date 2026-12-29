# FAMA — Creative Media Studio

A portfolio site for FAMA, a creative media studio. Dark, cinematic, editorial:
big type, large media, quiet motion.

> **This is a placeholder build.** FAMA has no logo, no approved palette or
> typography, no confirmed tagline, no approved About copy, no project media, no
> contact details and no social accounts yet. Everything here is a stand-in,
> labelled in the interface as such. Nothing in the site presents demo content
> as real FAMA work, and no client names, statistics or testimonials were
> invented.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/ (also writes 404.html + .nojekyll)
npm run preview    # serve the production build
```

Node 20+.

## Stack

React 19 · Vite · Tailwind CSS v4 (`@tailwindcss/vite`) · Motion for React ·
Lenis (smooth scroll) · Lucide icons · React Router. No backend, no database,
no external asset hosts: every image, clip and font is local in `public/`.

---

## Where to change things

| What | File | Notes |
| --- | --- | --- |
| Brand name, descriptor, nav | `src/data/siteConfig.js` | `brand.tagline` is `null` on purpose: no approved tagline exists, so nothing renders. |
| Hero copy | `src/data/siteConfig.js` → `hero` | Temporary copy supplied by FAMA. |
| Studio / About copy | `src/data/siteConfig.js` → `studio` | Provisional. Paragraphs and the three principles are arrays. |
| Contact email, location, footer | `src/data/siteConfig.js` → `contact`, `footer` | Email is `hello@fama.example` and marked placeholder in the UI. Set `emailPlaceholder` / `locationPlaceholder` to `false` once real. |
| Colours | `src/styles.css` → `@theme` | One accent token: `--color-acid`. Change it once and the whole site follows. |
| Typefaces | `src/styles.css` `@font-face` + `public/fonts/` | Manrope (main/body) and DM Mono (labels, numbers, metadata), self-hosted. |
| Projects | `src/data/projects.js` | Add an object to the array; routes, cards and the case-study page follow automatically. |
| Services | `src/data/services.js` | The four confirmed groups; descriptions are provisional. |
| Social links | `src/data/socialLinks.js` | `href: null` renders the name unlinked with "link pending". |
| Hero showreel + poster | `public/videos/fama-showreel-placeholder.mp4`, `public/images/hero-poster.jpg` | Swap the two files, keep the names, change nothing in the code. Set `media.hasRealShowreel: true` to drop the "Showreel pending" label. |
| Project card hover clips | `src/data/projects.js` → `previewVideo` | Any project can have one; `null` falls back to a still-only hover. |
| Favicon / logo | `public/favicon.svg` | A temporary mark, not a logo. |
| Placeholder stills | `scripts/make-placeholders.py` | Regenerate with `python3 scripts/make-placeholders.py` (needs numpy + Pillow). |

### Adding a project

```js
// src/data/projects.js
{
  slug: "real-project-slug",      // becomes /work/real-project-slug
  title: "Project name",
  category: "Branding",
  year: "2027",
  client: null,                   // only fill this once the client has approved being named
  summary: "One line for the card.",
  description: ["Paragraph one.", "Paragraph two."],
  cover: "images/project-cover.jpg",
  portrait: "images/project-portrait.jpg",
  detail: "images/project-detail.jpg",
  gallery: ["images/project-extra-1.jpg"],
  video: null,                    // or "videos/project-film.mp4"
  previewVideo: null,             // optional silent hover loop
  credits: [{ label: "Role", value: "Direction" }],
  isPlaceholder: false,           // hides the "Placeholder project" tag
}
```

No component needs editing.

---

## Structure

```
public/
  fonts/            Manrope + DM Mono (self-hosted, woff2)
  images/           placeholder stills, posters, hero poster
  videos/           placeholder showreel, behind-the-scenes clips, hover loops
  favicon.svg
src/
  components/       Navbar, Preloader, CustomCursor, MagneticButton,
                    ProjectCard, SectionHeading, Media, Marquee, Reveal,
                    ScrollProgress, SmoothScroll
  sections/         Hero, Work, Studio, Services, BehindScenes, Contact
  pages/            ProjectDetails
  data/             siteConfig, projects, services, socialLinks
  lib/              assets, motion tokens, scroll bridge, document title
  styles.css        Tailwind v4 theme + custom visual detail
  App.jsx, main.jsx
scripts/            make-placeholders.py, postbuild.mjs, shots.mjs
```

### Motion, deliberately small

- **Custom cursor** — dot plus trailing ring, fine pointers only, grows over anything interactive.
- **Smooth scrolling** — Lenis, with a single instance app-wide; disabled for `prefers-reduced-motion`.
- **Magnetic buttons** — pointer-following spring, primary actions only.
- **Video hover preview** — project cards play a muted loop on hover; only mounted on hover-capable pointers.
- **Project detail pages** — `/work/:slug`, real routes, deep-linkable.
- **Preloader** — counts in once per session, then lifts away.
- **Scroll animations** — one shared `Reveal` component and one set of motion tokens in `src/lib/motion.js` (no duplicated animation logic).
- **Optimised mobile** — no custom cursor or hover previews on touch, clips preload metadata only, stills lazy-load.
- Plus: scroll progress line, section reveals, image scale on hover, mobile menu transition, `prefers-reduced-motion` respected everywhere.

GSAP is not included: there was no timeline need that Motion did not cover.

---

## Deploying

The build is a static bundle. `npm run build` uses base `/`; pass `BASE=/repo-name/`
to target a GitHub Pages project path:

```bash
BASE=/fama-portfolio/ npm run build
```

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push
to `main`, choosing the base path automatically (repo site vs. `<user>.github.io`).
`scripts/postbuild.mjs` copies `index.html` to `404.html` so deep links such as
`/work/placeholder-01` survive a hard refresh, and writes `.nojekyll`.

---

## Asset provenance

See `CREDITS.md`. Placeholder stills are generated (not photographs); placeholder
clips come from Mixkit under its free commercial license and are re-encoded
locally. No asset is hotlinked.
