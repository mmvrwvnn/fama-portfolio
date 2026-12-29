import { useState } from "react";
import { asset } from "../lib/assets";

/**
 * Image frame with a fade-in, lazy loading and an honest placeholder label.
 * `label` is hidden once a real asset replaces the placeholder file.
 */
export default function Media({
  src,
  alt,
  ratio = "16 / 9",
  className = "",
  priority = false,
  label,
  showLabel = true,
  sizes,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`media-frame media-sheen group relative ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <img
        src={asset(src)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
      {showLabel ? (
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-bone/20 bg-obsidian/55 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-bone/60 backdrop-blur-sm">
          {label || "Placeholder"}
        </span>
      ) : null}
    </div>
  );
}
