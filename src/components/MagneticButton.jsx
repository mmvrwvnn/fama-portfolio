import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

/**
 * Magnetic button: the element leans toward the pointer and springs back.
 * Used for primary actions only, so the effect stays a detail.
 */
export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  className = "btn-primary",
  strength = 0.32,
  ...rest
}) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 16, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 16, mass: 0.4 });

  const handleMove = (event) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const inner = to ? (
    <Link to={to} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  ) : href ? (
    <a href={href} className={className} onClick={onClick} {...rest}>
      {children}
    </a>
  ) : (
    <button type="button" className={className} onClick={onClick} {...rest}>
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      className="inline-flex"
      style={{ x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      data-cursor="hover"
    >
      {inner}
    </motion.div>
  );
}
