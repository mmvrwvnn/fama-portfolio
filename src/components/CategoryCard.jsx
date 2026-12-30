import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { asset } from "../lib/assets";
import { projectsInCategory } from "../data/categories";

/** One discipline on the homepage. Navy panel, image, and the projects inside. */
export default function CategoryCard({ category, priority = false }) {
  const list = projectsInCategory(category.slug);

  return (
    <Link
      to={`/work/category/${category.slug}`}
      className="group panel-navy block p-3 md:p-4"
      data-cursor="view"
      data-cursor-label="Open"
    >
      <div className="media-frame relative overflow-hidden" style={{ aspectRatio: "16 / 10" }}>
        <img
          src={asset(category.cover)}
          alt={`${category.title} — placeholder visual`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/70">
          {category.index}
        </span>
        <span className="absolute right-3 top-3 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/50">
          {list.length} {list.length === 1 ? "project" : "projects"}
        </span>
      </div>

      <div className="flex items-start justify-between gap-4 px-1 pb-2 pt-5">
        <div>
          <h3 className="text-[1.55rem] font-semibold leading-tight tracking-[-0.035em] transition-colors duration-500 group-hover:text-ice md:text-[2rem]">
            {category.title}
          </h3>
          <p className="label mt-2.5 text-steel">{category.short}</p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
            {list.map((project) => (
              <li key={project.slug} className="label-sm text-paper/40">
                {project.title}
              </li>
            ))}
          </ul>
        </div>
        <ArrowUpRight
          size={20}
          strokeWidth={1.3}
          className="mt-1 shrink-0 text-steel transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ice"
        />
      </div>
    </Link>
  );
}
