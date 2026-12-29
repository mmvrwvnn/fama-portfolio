import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { asset } from "../lib/assets";

/**
 * Project card. The hover video only mounts on hover-capable pointers and never
 * plays for reduced-motion visitors; otherwise the still does the work.
 */
export default function ProjectCard({ project, index, layout = "wide", priority = false }) {
  const [canHover, setCanHover] = useState(false);
  const videoRef = useRef(null);
  const ratio = layout === "tall" ? "4 / 5" : "16 / 10";
  const still = layout === "tall" ? project.portrait : project.cover;

  useEffect(() => {
    const hoverable = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanHover(hoverable && !reduce);
  }, []);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    const promise = video.play();
    if (promise?.catch) promise.catch(() => {});
  };

  const stop = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
  };

  return (
    <Link
      to={`/work/${project.slug}`}
      className="group block"
      data-cursor="view"
      data-cursor-label="View"
      onMouseEnter={canHover ? play : undefined}
      onMouseLeave={canHover ? stop : undefined}
    >
      <div
        className="media-frame media-sheen relative overflow-hidden"
        style={{ aspectRatio: ratio }}
      >
        <img
          src={asset(still)}
          alt={`${project.title} — placeholder visual`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        />

        {canHover && project.previewVideo ? (
          <video
            ref={videoRef}
            src={asset(project.previewVideo)}
            poster={asset(still)}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        ) : null}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/5 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-95" />

        {project.isPlaceholder ? (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-bone/20 bg-obsidian/55 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-bone/65 backdrop-blur-sm">
            Placeholder project
          </span>
        ) : null}

        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-4">
          <span className="label text-bone/80">{project.category}</span>
          <span className="label text-bone/55">{project.year}</span>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="text-[1.6rem] font-semibold leading-tight tracking-[-0.03em] transition-colors duration-500 group-hover:text-acid md:text-[2rem]">
            {project.title}
          </h3>
          {layout === "wide" ? (
            <p className="body-copy mt-2 max-w-md text-[0.95rem]">{project.summary}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-3 pt-1">
          <span className="label text-bone/30">{String(index + 1).padStart(2, "0")}</span>
          <ArrowUpRight
            size={18}
            strokeWidth={1.4}
            className="text-bone/30 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-acid"
          />
        </div>
      </div>
    </Link>
  );
}
