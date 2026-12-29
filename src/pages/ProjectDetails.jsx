import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { getNextProject, getProject } from "../data/projects";
import { asset } from "../lib/assets";
import Reveal from "../components/Reveal";
import Media from "../components/Media";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProject(slug);
  const next = project ? getNextProject(project.slug) : null;

  useDocumentTitle(project ? project.title : null);

  if (!project) return <Navigate to="/" replace />;

  const meta = [
    { label: "Category", value: project.category },
    { label: "Year", value: project.year },
    { label: "Client", value: project.client || "Not disclosed" },
  ];

  return (
    <article className="pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="shell">
        <Reveal>
          <Link
            to="/#work"
            className="group inline-flex items-center gap-2 label text-bone/45 transition-colors hover:text-bone"
            data-cursor="hover"
          >
            <ArrowLeft
              size={14}
              strokeWidth={1.6}
              className="transition-transform duration-500 group-hover:-translate-x-1"
            />
            All work
          </Link>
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
            <dl className="grid grid-cols-3 gap-4 border-t border-bone/10 pt-4 md:grid-cols-1 md:gap-3 md:border-t-0 md:pt-0">
              {meta.map((row) => (
                <div key={row.label} className="md:flex md:items-baseline md:justify-between">
                  <dt className="label text-bone/30">{row.label}</dt>
                  <dd className="mt-1 text-sm text-bone/80 md:mt-0">{row.value}</dd>
                </div>
              ))}
            </dl>
            {project.isPlaceholder ? (
              <p className="label-sm mt-4 text-acid/70">Placeholder project</p>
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
            {project.description.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={0.05 * index}>
                <p className="body-copy mb-6 text-[1.02rem]">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
            <div className="border-t border-bone/10 pt-4">
              {project.credits?.map((credit) => (
                <div key={credit.label} className="flex items-baseline justify-between py-2">
                  <span className="label text-bone/30">{credit.label}</span>
                  <span className="text-sm text-bone/75">{credit.value}</span>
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
              <div className="relative flex aspect-video w-full flex-col items-center justify-center gap-4 overflow-hidden border border-bone/10 bg-charcoal">
                <div className="hero-stage opacity-70">
                  <div className="hero-glow hero-glow-a" />
                </div>
                <span className="relative flex items-center gap-3">
                  <Play size={16} strokeWidth={1.5} className="text-acid" />
                  <span className="label text-bone/60">Film pending</span>
                </span>
                <span className="relative label-sm text-bone/25">
                  Add a video path to this project in src/data/projects.js
                </span>
              </div>
            </Reveal>
          )}
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2 md:gap-5">
          {project.gallery?.map((image, index) => (
            <Reveal key={`${image}-${index}`} delay={0.05 * index} amount={0.1}>
              <Media
                src={image}
                alt={`${project.title} — gallery placeholder ${index + 1}`}
                ratio={index % 2 === 0 ? "4 / 5" : "16 / 10"}
                label="Placeholder"
              />
            </Reveal>
          ))}
        </div>

        {next ? (
          <Reveal className="mt-20 md:mt-28">
            <Link
              to={`/work/${next.slug}`}
              className="group block border-t border-bone/10 pt-8"
              data-cursor="view"
              data-cursor-label="Next"
            >
              <div className="flex items-baseline justify-between gap-6">
                <span className="label text-bone/30">Next project</span>
                <ArrowUpRight
                  size={22}
                  strokeWidth={1.3}
                  className="text-bone/40 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-acid"
                />
              </div>
              <h2 className="display-sm mt-4 transition-colors duration-500 group-hover:text-acid">
                {next.title}
              </h2>
              <p className="label mt-3 text-bone/35">
                {next.category} — {next.year}
              </p>
            </Link>
          </Reveal>
        ) : null}
      </div>
    </article>
  );
}
