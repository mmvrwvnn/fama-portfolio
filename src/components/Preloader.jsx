import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "../lib/motion";
import { siteConfig } from "../data/siteConfig";

/**
 * Preloader: counts in, then lifts away. Runs once per session and is skipped
 * entirely for visitors who prefer reduced motion.
 */
export default function Preloader({ onDone }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [mounted, setMounted] = useState(true);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const seen = sessionStorage.getItem("fama:loaded") === "1";
    if (reduce || seen) {
      setMounted(false);
      onDone?.();
      return;
    }

    document.body.classList.add("no-scroll");
    let value = 0;
    let finishTimer;
    const tick = setInterval(() => {
      value = Math.min(100, value + Math.random() * 11 + 5);
      setCount(Math.round(value));
      if (value >= 100) {
        clearInterval(tick);
        finishTimer = setTimeout(() => setLeaving(true), 260);
      }
    }, 70);

    return () => {
      clearInterval(tick);
      clearTimeout(finishTimer);
      document.body.classList.remove("no-scroll");
    };
  }, [reduce, onDone]);

  if (!mounted) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-obsidian px-6 py-6 md:px-10 md:py-8"
      initial={{ y: 0 }}
      animate={leaving ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 1, ease: EASE }}
      onAnimationComplete={() => {
        if (leaving) {
          sessionStorage.setItem("fama:loaded", "1");
          document.body.classList.remove("no-scroll");
          setMounted(false);
          onDone?.();
        }
      }}
      aria-hidden={leaving}
    >
      <div className="flex items-center justify-between">
        <span className="label text-bone/50">{siteConfig.brand.descriptor}</span>
        <span className="label text-bone/50">Placeholder build</span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="mask">
          <motion.span
            className="block text-[18vw] font-bold leading-[0.8] tracking-[-0.05em] md:text-[13vw]"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
          >
            {siteConfig.brand.name}
          </motion.span>
        </div>
        <span className="label mb-2 tabular-nums text-bone/70">
          {String(count).padStart(3, "0")}
        </span>
      </div>

      <div className="relative h-px w-full bg-bone/15">
        <motion.span
          className="absolute inset-y-0 left-0 block bg-acid"
          initial={{ width: "0%" }}
          animate={{ width: `${count}%` }}
          transition={{ ease: "linear", duration: 0.2 }}
        />
      </div>
    </motion.div>
  );
}
