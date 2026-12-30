import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { categories } from "../data/categories";
import { projects } from "../data/projects";
import { sectionNumbers } from "../data/siteConfig";
import SectionHeading from "../components/SectionHeading";
import CategoryCard from "../components/CategoryCard";
import Reveal from "../components/Reveal";

/**
 * The homepage presents the four categories first; the projects live one level
 * down, on /work/category/:slug and /work/:slug.
 */
export default function Work() {
  return (
    <section id="work" className="section">
      <div className="shell">
        <SectionHeading
          index={sectionNumbers.work}
          label="Selected Work"
          title="Four disciplines. Start with one."
          description="Each category opens the projects inside it. Everything shown is placeholder work while the real portfolio is built."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 md:gap-5">
          {categories.map((category, index) => (
            <Reveal key={category.slug} delay={0.05 * index} amount={0.15}>
              <CategoryCard category={category} priority={index < 2} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col gap-6 border-t border-paper/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="label text-paper/35">
            {projects.length} placeholder projects across {categories.length} categories
          </p>
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 label text-paper/70 transition-colors hover:text-ice"
          >
            All work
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
