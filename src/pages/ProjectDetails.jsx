import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { getProject, projects } from "../data/projects";
import { getCategory, projectsInCategory } from "../data/categories";
import { asset } from "../lib/assets";
import Reveal from "../components/Reveal";
import Media from "../components/Media";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProject(slug);

  useDocumentTitle(project ? project.title : null);

  if (!project) return <Navigate to="/work" replace />;

  const category = getCategory(project.categorySlug);
  const siblings = projectsInCategory(project.categorySlug).filter(
    (item) => item.slug !== project.slug
  );
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = siblings[0] || projects[(index + 1) % projects.length];

  const meta = [
    { label: "Category", value: project.category, to: category ? `/work/category/${category.slug}` : null },
    { label: "Year", value: project.year },
    { label: "Client", value: project.client || "Not disclosed" },
  ];

  return (
    <article className="pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="shell">
        <Reveal>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-3 label text-paper/40">
            <Link to="/work" className="transition-colors hover:text-paper">
              Work
            </Link>
            {category ? (
              <>
                <span className="text-paper/20">/</span>
                <Link
                  to={`/work/category/${category.slug}`}
                  className="transition-colors hover:text-paper"
                >
                  {category.title}
                </Link>
              </>
            ) : null}
            <span className="text-paper/20">/</span>
            <span className="text-paper/70">{project.title}</span>
          </nav>
        </Reveal>

        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Reveal delay={0.04}>
              <h1 className="display-sm">{project.title}</h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="body-copy mt-5 max-w-xl">{project.summary}</p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="md:col-span-4">
            <dl className="grid grid-cols-3 gap-4 border-t border-paper/10 pt-4 md:grid-cols-1 md:gap-3 md:border-t-0 md:pt-0">
              {meta.map((row) => (
                <div key={row.label} className="md:flex md:items-baseline md:justify-between">
                  <dt className="label text-paper/30">{row.label}</dt>
                  <dd className="mt-1 text-sm text-paper/80 md:mt-0">
                    {row.to ? (
                      <Link to={row.to} className="transition-colors hover:text-ice">
                        {row.value}
                      </Link>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {project.isPlaceholder ? (
              <p className="label-sm mt-4 text-ice/70">Placeholder project</p>
            ) : null}
          </Reveal>
        </div>

        <Reveal className="mt-12 md:mt-16" amount={0.05}>
          <Media
            src={project.cover}
            alt={`${project.title} — cover placeholder`}
            ratio="16 / 9"
            priority
            label="Placeholder cover"
          />
        </Reveal>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            {project.description.map((paragraph, paragraphIndex) => (
              <Reveal key={paragraph.slice(0, 24)} delay={0.05 * paragraphIndex}>
                <p className="body-copy mb-6 text-[1.02rem]">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
            <div className="border-t border-paper/10 pt-4">
              {project.credits?.map((credit) => (
                <div key={credit.label} className="flex items-baseline justify-between py-2">
                  <span className="label text-paper/30">{credit.label}</span>
                  <span className="text-sm text-paper/75">{credit.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8 md:mt-12" amount={0.05}>
          <Media
            src={project.detail}
            alt={`${project.title} — detail placeholder`}
            ratio="16 / 9"
            label="Placeholder"
          />
        </Reveal>

        <div className="mt-16 md:mt-24">
          {project.video ? (
            <video
              className="w-full"
              src={asset(project.video)}
              controls
              playsInline
              poster={asset(project.cover)}
            />
          ) : (
            <Reveal>
              <div className="relative flex aspect-video w-full flex-col items-center justify-center gap-4 overflow-hidden border border-ice/15 bg-navy">
                <div className="hero-stage opacity-70">
                  <div className="hero-glow hero-glow-a" />
                </div>
                <span className="relative flex items-center gap-3">
                  <Play size={16} strokeWidth={1.5} className="text-ice" />
                  <span className="label text-paper/60">Film pending</span>
                </span>
                <span className="relative label-sm text-paper/25">
                  Add a video path to this project in src/data/projects.js
                </span>
              </div>
            </Reveal>
          )}
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2 md:gap-5">
          {project.gallery?.map((image, imageIndex) => (
            <Reveal key={`${image}-${imageIndex}`} delay={0.05 * imageIndex} amount={0.1}>
              <Media
                src={image}
                alt={`${project.title} — gallery placeholder ${imageIndex + 1}`}
                ratio={imageIndex % 2 === 0 ? "4 / 5" : "16 / 10"}
                label="Placeholder"
              />
            </Reveal>
          ))}
        </div>

        {siblings.length ? (
          <div className="mt-20 border-t border-paper/10 pt-8 md:mt-24">
            <p className="label text-paper/35">
              More in {category ? category.title : project.category}
            </p>
            <ul className="mt-5 divide-y divide-paper/10">
              {siblings.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/work/${item.slug}`}
                    className="group flex items-baseline justify-between gap-6 py-4"
                    data-cursor="hover"
                  >
                    <span className="text-[1.25rem] tracking-[-0.02em] transition-colors group-hover:text-ice md:text-[1.5rem]">
                      {item.title}
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="label text-paper/30">{item.year}</span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.4}
                        className="text-paper/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ice"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {next ? (
          <Reveal className="mt-16 md:mt-20">
            <Link
              to={`/work/${next.slug}`}
              className="group block border-t border-paper/10 pt-8"
              data-cursor="view"
              data-cursor-label="Next"
            >
              <div className="flex items-baseline justify-between gap-6">
                <span className="label text-paper/30">Next project</span>
                <ArrowUpRight
                  size={22}
                  strokeWidth={1.3}
                  className="text-paper/40 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ice"
                />
              </div>
              <h2 className="display-sm mt-4 transition-colors duration-500 group-hover:text-ice">
                {next.title}
              </h2>
              <p className="label mt-3 text-paper/35">
                {next.category} — {next.year}
              </p>
            </Link>
          </Reveal>
        ) : null}
      </div>
    </article>
  );
}
