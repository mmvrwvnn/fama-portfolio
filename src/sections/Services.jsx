import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { services } from "../data/services";
import { sectionNumbers } from "../data/siteConfig";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { asset } from "../lib/assets";
import { EASE } from "../lib/motion";

/**
 * Services list. On hover-capable screens a preview image trails the pointer;
 * on touch it simply does not exist, and the list carries itself.
 */
export default function Services() {
  const [active, setActive] = useState(null);
  const reduce = useReducedMotion();
  const canPreview = useRef(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const previewX = useSpring(x, { stiffness: 160, damping: 22, mass: 0.6 });
  const previewY = useSpring(y, { stiffness: 160, damping: 22, mass: 0.6 });

  if (typeof window !== "undefined" && !canPreview.current) {
    canPreview.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce;
  }

  const handleMove = (event) => {
    if (!canPreview.current) return;
    x.set(event.clientX + 28);
    y.set(event.clientY - 150);
  };

  return (
    <section id="services" className="band-navy section" onMouseMove={handleMove}>
      <div className="shell">
        <SectionHeading
          index={sectionNumbers.services}
          label="Services"
          description="Four disciplines, one studio. Descriptions are provisional copy."
        />

        <div className="mt-14 md:mt-20" onMouseLeave={() => setActive(null)}>
          {services.map((service, index) => (
            <Reveal key={service.id} amount={0.2}>
              <div
                className="group relative border-t border-paper/12 py-8 transition-colors duration-500 md:py-11"
                onMouseEnter={() => canPreview.current && setActive(index)}
              >
                <div className="grid gap-5 md:grid-cols-12 md:items-start md:gap-6">
                  <span className="label text-paper/35 md:col-span-1">{service.id}</span>

                  <h3 className="text-[1.65rem] font-semibold leading-[1.05] tracking-[-0.035em] transition-colors duration-500 group-hover:text-ice md:col-span-4 md:text-[2.1rem]">
                    {service.title}
                  </h3>

                  <ul className="flex flex-col gap-1.5 md:col-span-4">
                    {service.items.map((item) => (
                      <li key={item} className="label text-paper/55">
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="body-copy max-w-sm text-[0.95rem] md:col-span-3">
                    {service.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="hairline" />
        </div>
      </div>

      <AnimatePresence>
        {canPreview.current ? (
          <motion.div
            className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[280px] w-[210px] overflow-hidden lg:block"
            style={{ x: previewX, y: previewY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: active !== null ? 1 : 0, scale: active !== null ? 1 : 0.94 }}
            transition={{ duration: 0.4, ease: EASE }}
            aria-hidden="true"
          >
            <AnimatePresence mode="popLayout">
              {active !== null ? (
                <motion.img
                  key={services[active].id}
                  src={asset(services[active].image)}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                />
              ) : null}
            </AnimatePresence>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
