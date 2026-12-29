import { motion, useReducedMotion } from "motion/react";
import { fadeUp, fadeIn, viewportOnce } from "../lib/motion";

/** Shared scroll reveal. Every section uses this instead of its own animation. */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  as = "div",
  amount,
  ...rest
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  const variants = variant === "fade" ? fadeIn : fadeUp;

  if (reduce) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }

  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={amount ? { once: true, amount } : viewportOnce}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
