import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  categories,
  getCategory,
  getNextCategory,
  projectsInCategory,
} from "../data/categories";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import useDocumentTitle from "../lib/useDocumentTitle";

// Editorial rhythm for a category grid: wide, tall, wide, tall, then full width.
const LAYOUT = [
  { className: "md:col-span-7", kind: "wide" },
  { className: "md:col-span-5 md:mt-16", kind: "tall" },
  { className: "md:col-span-5", kind: "tall" },
  { className: "md:col-span-7 md:mt-16", kind: "wide" },
  { className: "md:col-span-12", kind: "wide" },
];

/** /work/category/:slug — one discipline, curated. */
export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategory(slug);
  const list = category ? projectsInCategory(category.slug) : [];
  const next = category ? getNextCategory(category.slug) : null;

  useDocumentTitle(category ? category.title : null);

  if (!category) return <Navigate to="/work" replace />;

  return (
    <article className="pb-0 pt-28 md:pt-36">
      <div className="shell">
        <Reveal>
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 label text-paper/40">
            <Link to="/work" className="transition-colors hover:text-paper">
              Work
            </Link>
            <span className="text-paper/20">/</span>
            <span className="text-paper/70">{category.title}</span>
          </nav>
        </Reveal>

        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Reveal delay={0.04}>
              <h1 className="display-sm">{category.title}</h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="body-copy mt-5 max-w-xl">{category.description}</p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="md:col-span-4">
            <dl className="grid grid-cols-2 gap-4 border-t border-paper/10 pt-4 md:grid-cols-1 md:gap-3 md:border-t-0 md:pt-0">
              <div className="md:flex md:items-baseline md:justify-between">
                <dt className="label text-paper/30">Category</dt>
                <dd className="mt-1 text-sm text-paper/80 md:mt-0">{category.index}</dd>
              </div>
              <div className="md:flex md:items-baseline md:justify-between">
                <dt className="label text-paper/30">Projects</dt>
                <dd className="mt-1 text-sm text-paper/80 md:mt-0">{list.length}</dd>
              </div>
              <div className="md:flex md:items-baseline md:justify-between">
                <dt className="label text-paper/30">Discipline</dt>
                <dd className="mt-1 text-sm text-paper/80 md:mt-0">{category.short}</dd>
              </div>
            </dl>
            <p className="label-sm mt-4 text-ice/70">Placeholder projects</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-16 md:mt-20 md:grid-cols-12 md:gap-y-24">
          {list.map((project, index) => {
            const layout = LAYOUT[index % LAYOUT.length];
            return (
              <Reveal key={project.slug} className={layout.className} amount={0.12}>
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
      </div>

      {next ? (
        <div className="band-navy mt-24 md:mt-32">
          <div className="shell py-14 md:py-20">
            <Reveal>
              <Link
                to={`/work/category/${next.slug}`}
                className="group block"
                data-cursor="view"
                data-cursor-label="Next"
              >
                <div className="flex items-baseline justify-between gap-6">
                  <span className="label text-paper/45">Next category</span>
                  <ArrowUpRight
                    size={22}
                    strokeWidth={1.3}
                    className="text-paper/40 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ice"
                  />
                </div>
                <h2 className="display-sm mt-4 text-paper transition-colors duration-500 group-hover:text-ice">
                  {next.title}
                </h2>
                <p className="label mt-3 text-paper/40">{next.short}</p>
              </Link>
            </Reveal>

            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-paper/15 pt-6">
              {categories
                .filter((item) => item.slug !== next.slug)
                .map((item) => (
                  <Link
                    key={item.slug}
                    to={`/work/category/${item.slug}`}
                    className="label text-paper/45 transition-colors hover:text-ice"
                  >
                    {item.title}
                  </Link>
                ))}
              <Link to="/work" className="label text-paper/45 transition-colors hover:text-ice">
                All work
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <div className="shell py-12">
        <Reveal>
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 label text-paper/45 transition-colors hover:text-paper"
          >
            <ArrowLeft
              size={14}
              strokeWidth={1.6}
              className="transition-transform duration-500 group-hover:-translate-x-1"
            />
            All categories
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
