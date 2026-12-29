import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import { sectionNumbers } from "../data/siteConfig";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";

// Editorial rhythm: wide and tall cards alternate so the grid never reads as a template.
const LAYOUT = [
  { className: "md:col-span-8", kind: "wide" },
  { className: "md:col-span-4 md:mt-24", kind: "tall" },
  { className: "md:col-span-5 md:col-start-2 md:mt-8", kind: "tall" },
  { className: "md:col-span-7 md:mt-24", kind: "wide" },
  { className: "md:col-span-4 md:mt-10", kind: "tall" },
  { className: "md:col-span-8 md:mt-28", kind: "wide" },
  { className: "md:col-span-7", kind: "wide" },
  { className: "md:col-span-5 md:mt-20", kind: "tall" },
  { className: "md:col-span-12 md:mt-24", kind: "wide" },
];

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="shell">
        <SectionHeading
          index={sectionNumbers.work}
          label="Selected Work"
          description="Demo entries with generated placeholder visuals. Each card is a real route: open one to see the case-study layout."
        />

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-16 md:mt-20 md:grid-cols-12 md:gap-y-24">
          {projects.map((project, index) => {
            const layout = LAYOUT[index % LAYOUT.length];
            return (
              <Reveal key={project.slug} className={layout.className} amount={0.15}>
                <ProjectCard
                  project={project}
                  index={index}
                  layout={layout.kind}
                  priority={index < 2}
                />
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-20 flex flex-col gap-6 border-t border-bone/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="label text-bone/35">
            Placeholder projects — real work replaces them in src/data/projects.js
          </p>
          <Link
            to={`/work/${projects[0].slug}`}
            className="group inline-flex items-center gap-2 label text-bone/70 transition-colors hover:text-acid"
          >
            Open a case study
            <ArrowUpRight
              size={14}
              strokeWidth={1.6}
              className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
