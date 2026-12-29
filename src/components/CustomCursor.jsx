import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

/**
 * Custom cursor: a precise dot plus a trailing ring that grows over anything
 * interactive. Only mounted for fine pointers, so touch devices never pay for it.
 */
export default function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 34, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 380, damping: 34, mass: 0.45 });
  const dotX = useSpring(x, { stiffness: 1200, damping: 60, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 1200, damping: 60, mass: 0.2 });

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;

    const move = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const over = (event) => {
      const target = event.target.closest("a, button, [data-cursor]");
      if (!target) {
        setHovering(false);
        setLabel("");
        return;
      }
      setHovering(true);
      setLabel(target.getAttribute("data-cursor-label") || "");
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY }} data-hover={hovering}>
        <span className="cursor-label">{label || "View"}</span>
      </motion.div>
      <motion.div className="cursor-dot" style={{ x: dotX, y: dotY }} />
    </>
  );
}
