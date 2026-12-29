import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

/** Thin scroll progress line — the only always-on indicator in the UI. */
export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.3,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-acid"
      style={{ scaleX }}
    />
  );
}
