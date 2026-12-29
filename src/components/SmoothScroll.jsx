import { useEffect } from "react";
import Lenis from "lenis";
import { setLenis } from "../lib/scroll";

/**
 * Smooth scrolling. One instance for the whole app; disabled entirely when the
 * visitor prefers reduced motion, in which case native scrolling takes over.
 */
export default function SmoothScroll({ children }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
      smoothWheel: true,
      anchors: true,
    });
    setLenis(lenis);

    let frame;
    const loop = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return children;
}
