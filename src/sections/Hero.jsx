import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { asset } from "../lib/assets";
import { EASE, maskLine, stagger } from "../lib/motion";
import MagneticButton from "../components/MagneticButton";
import { scrollToTarget } from "../lib/scroll";

/**
 * Hero. Three layers, in order: the CSS cinematic stage (always present, so the
 * section never shows an empty box), the showreel video once it can actually
 * play, and the dark scrim that keeps the type readable.
 */
export default function Hero({ started = true }) {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const [videoReady, setVideoReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const lastLine = siteConfig.hero.headline[siteConfig.hero.headline.length - 1];
  const endsWithStop = lastLine.endsWith(".");
  const lastWords = endsWithStop ? lastLine.slice(0, -1) : lastLine;

  const lines = [
    ...siteConfig.hero.headline.slice(0, -1),
    lastWords,
  ];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ y: stageY }}>
        <div className="hero-stage">
          <div className="hero-glow hero-glow-a" />
          <div className="hero-glow hero-glow-b" />
          <div className="hero-glow hero-glow-c" />
          <div className="hero-beam" />
          <div className="hero-horizon" />
        </div>

        <video
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          src={asset(siteConfig.media.showreel)}
          poster={asset(siteConfig.media.poster)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setVideoReady(true)}
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/85 via-obsidian/35 to-obsidian" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_20%_20%,transparent_0%,rgba(9,9,9,0.55)_100%)]" />

      <motion.div
        className="shell relative z-10 flex min-h-[100svh] flex-col justify-between pb-8 pt-28 md:pb-10 md:pt-32"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          className="flex flex-wrap items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: started ? 1 : 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        >
          <span className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-acid" />
            <span className="label text-bone/70">{siteConfig.hero.eyebrow}</span>
          </span>
          <span className="label hidden text-bone/35 sm:block">
            {siteConfig.media.hasRealShowreel ? "Showreel" : siteConfig.media.pendingNote}
          </span>
        </motion.div>

        <div className="my-auto max-w-[92rem] py-8 md:py-10">
          <motion.h1
            className="display"
            variants={stagger(0.12, 0.35)}
            initial="hidden"
            animate={started ? "show" : "hidden"}
          >
            {lines.map((line, index) => (
              <span className="mask" key={line}>
                <motion.span variants={reduce ? undefined : maskLine} className="block">
                  {line}
                  {index === lines.length - 1 && endsWithStop ? (
                    <span className="text-acid">.</span>
                  ) : null}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.div
            className="mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between"
            initial={{ opacity: 0, y: 18 }}
            animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 1, delay: 0.85, ease: EASE }}
          >
            <p className="max-w-md text-[1.02rem] leading-relaxed text-bone/70 md:text-[1.12rem]">
              {siteConfig.hero.support}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => scrollToTarget("#work")}
                className="btn-primary"
                data-cursor="hover"
              >
                {siteConfig.hero.primaryCta.label}
                <ArrowDown size={14} strokeWidth={1.8} />
              </MagneticButton>
              <MagneticButton
                onClick={() => scrollToTarget("#contact")}
                className="btn-ghost"
                data-cursor="hover"
              >
                {siteConfig.hero.secondaryCta.label}
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="flex flex-wrap items-end justify-between gap-6 pt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: started ? 1 : 0 }}
          transition={{ duration: 1, delay: 1.1, ease: EASE }}
        >
          <button
            type="button"
            onClick={() => scrollToTarget("#work")}
            className="group flex items-center gap-3"
            aria-label="Scroll to selected work"
          >
            <span className="relative block h-10 w-px overflow-hidden bg-bone/25">
              <motion.span
                className="absolute inset-x-0 top-0 block h-4 bg-acid"
                animate={reduce ? undefined : { y: ["-100%", "260%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
            <span className="label text-bone/45 transition-colors group-hover:text-bone">
              Scroll
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {siteConfig.hero.disciplines.map((item, index) => (
              <span key={item} className="label-sm text-bone/35">
                {index > 0 ? <span className="mr-5 text-bone/20">/</span> : null}
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
