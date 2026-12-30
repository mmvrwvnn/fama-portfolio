import { siteConfig, sectionNumbers } from "../data/siteConfig";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Media from "../components/Media";
import Marquee from "../components/Marquee";

export default function Studio() {
  const { studio } = siteConfig;

  return (
    <section id="studio" className="relative">
      <Marquee
        items={["Design", "Film", "Photography", "Digital", "Art direction", "Campaigns"]}
      />

      <div className="shell section">
        <SectionHeading index={sectionNumbers.studio} label={studio.label} />

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="display-sm max-w-2xl">{studio.statement}</h2>
            </Reveal>

            <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-10">
              {studio.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.08 * index}>
                  <p className="body-copy">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12 flex items-center gap-4">
              <span className="hairline flex-1" />
              <span className="label text-paper/40">{studio.positioning}</span>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <Media
                src={studio.image}
                alt="Studio placeholder image"
                ratio="4 / 5"
                label="Placeholder"
              />
              <p className="label-sm mt-3 text-paper/30">{studio.imageCaption}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border-t border-paper/10 md:mt-24 md:grid-cols-3">
          {studio.principles.map((principle, index) => (
            <Reveal
              key={principle.title}
              delay={0.06 * index}
              className="border-b border-paper/10 py-8 md:border-b-0 md:border-r md:pr-8 md:last:border-r-0 md:pl-8 md:first:pl-0"
            >
              <span className="label text-ice">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em]">{principle.title}</h3>
              <p className="body-copy mt-2 max-w-xs text-[0.95rem]">{principle.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
