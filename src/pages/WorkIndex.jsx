import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { categories, projectsInCategory } from "../data/categories";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import useDocumentTitle from "../lib/useDocumentTitle";

/** /work — every category, with its projects underneath. */
export default function WorkIndex() {
  useDocumentTitle("Work");

  return (
    <article className="pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="shell">
        <Reveal>
          <Link
            to="/"
            className="group inline-flex items-center gap-2 label text-paper/45 transition-colors hover:text-paper"
          >
            <ArrowLeft
              size={14}
              strokeWidth={1.6}
              className="transition-transform duration-500 group-hover:-translate-x-1"
            />
            Home
          </Link>
        </Reveal>

        <Reveal delay={0.04}>
          <h1 className="display mt-8">Work</h1>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="body-copy max-w-xl">
              Four categories, ten placeholder projects. Every entry is demo content:
              the real portfolio replaces them in src/data/projects.js.
            </p>
            <p className="label text-paper/35">Selected work</p>
          </div>
        </Reveal>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {categories.map((category) => {
            const list = projectsInCategory(category.slug);
            return (
              <section key={category.slug} aria-labelledby={`cat-${category.slug}`}>
                <Reveal>
                  <div className="hairline" />
                  <div className="flex flex-col gap-3 pt-5 md:flex-row md:items-baseline md:justify-between">
                    <div className="flex items-baseline gap-4">
                      <span className="label text-steel">{category.index}</span>
                      <Link
                        to={`/work/category/${category.slug}`}
                        id={`cat-${category.slug}`}
                        className="heading-lg transition-colors duration-500 hover:text-ice"
                      >
                        {category.title}
                      </Link>
                    </div>
                    <Link
                      to={`/work/category/${category.slug}`}
                      className="group inline-flex items-center gap-2 label text-paper/40 transition-colors hover:text-ice"
                    >
                      {list.length} {list.length === 1 ? "project" : "projects"}
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.6}
                        className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </Reveal>

                <div className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-16">
                  {list.map((project, index) => (
                    <Reveal key={project.slug} delay={0.04 * index} amount={0.1}>
                      <ProjectCard
                        project={project}
                        index={index}
                        layout={index % 3 === 1 ? "tall" : "wide"}
                      />
                    </Reveal>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </article>
  );
}
