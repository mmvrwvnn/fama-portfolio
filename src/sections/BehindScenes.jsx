import { useReducedMotion } from "motion/react";
import { behindScenes } from "../data/projects";
import { sectionNumbers } from "../data/siteConfig";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Media from "../components/Media";
import { asset } from "../lib/assets";

/**
 * Behind the scenes: a mixed stills/clips gallery. Clips autoplay muted and
 * inline, and fall back to their poster frame for reduced-motion visitors.
 */
export default function BehindScenes() {
  const reduce = useReducedMotion();

  return (
    <section id="behind" className="section">
      <div className="shell">
        <SectionHeading
          index={sectionNumbers.behind}
          label="Behind the Scenes"
          description="The room before the frame: set-ups, tests, edits. Stills and film both live here."
        />

        <div className="mt-14 columns-2 gap-3 md:mt-20 md:columns-3 md:gap-5 [&>*]:mb-3 md:[&>*]:mb-5">
          {behindScenes.map((item, index) => {
            const ratio = item.span === "tall" ? "4 / 5" : "16 / 10";
            const showClip = Boolean(item.video) && !reduce;

            return (
              <Reveal
                key={item.src || item.video}
                delay={0.04 * (index % 3)}
                className="break-inside-avoid"
                amount={0.1}
              >
                <figure className="group">
                  {showClip ? (
                    <div
                      className="media-frame media-sheen relative overflow-hidden"
                      style={{ aspectRatio: ratio }}
                    >
                      <video
                        src={asset(item.video)}
                        poster={asset(item.poster)}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                      <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-bone/20 bg-obsidian/55 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-bone/60 backdrop-blur-sm">
                        Placeholder clip
                      </span>
                    </div>
                  ) : (
                    <Media
                      src={item.video ? item.poster : item.src}
                      alt={`Behind the scenes — placeholder ${index + 1}`}
                      ratio={ratio}
                      label={item.video ? "Placeholder clip" : "Placeholder"}
                    />
                  )}
                  <figcaption className="label-sm mt-3 text-bone/35">{item.caption}</figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex items-center gap-4">
          <span className="h-1.5 w-1.5 rounded-full bg-acid" />
          <p className="label text-bone/35">
            Placeholder media — real stills and clips drop into public/images and
            public/videos
          </p>
        </Reveal>
      </div>
    </section>
  );
}
