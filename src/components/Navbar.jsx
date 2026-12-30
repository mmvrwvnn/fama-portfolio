import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { EASE } from "../lib/motion";
import { scrollToTarget } from "../lib/scroll";
import MagneticButton from "./MagneticButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  const go = (event, href) => {
    event.preventDefault();
    const id = href.replace("#", "");
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => scrollToTarget(`#${id}`), 140);
    } else {
      scrollToTarget(`#${id}`);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[50] transition-all duration-500 ${
          scrolled
            ? "border-b border-ice/15 bg-navy/90 py-3 backdrop-blur-md"
            : "border-b border-transparent py-5"
        }`}
      >
        <div className="shell flex items-center justify-between gap-6">
          <Link
            to="/"
            className="group flex items-baseline gap-3"
            aria-label={`${siteConfig.brand.name} — home`}
            onClick={() => {
              if (location.pathname === "/") scrollToTarget("#top");
            }}
          >
            <span className="text-[1.35rem] font-extrabold leading-none tracking-[-0.06em]">
              {siteConfig.brand.name}
            </span>
            <span className="label-sm hidden text-paper/40 sm:block">
              {siteConfig.brand.descriptor}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Sections">
            {siteConfig.nav.map((item) =>
              item.to ? (
                <Link key={item.href} to={item.to} className="group flex items-baseline gap-2">
                  <span className="label-sm text-paper/30 transition-colors group-hover:text-ice">
                    {item.index}
                  </span>
                  <span className="label underline-sweep text-paper/75 transition-colors group-hover:text-paper">
                    {item.label}
                  </span>
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => go(event, item.href)}
                  className="group flex items-baseline gap-2"
                >
                  <span className="label-sm text-paper/30 transition-colors group-hover:text-ice">
                    {item.index}
                  </span>
                  <span className="label underline-sweep text-paper/75 transition-colors group-hover:text-paper">
                    {item.label}
                  </span>
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MagneticButton
                href="#contact"
                className="btn-ghost"
                onClick={(event) => go(event, "#contact")}
                data-cursor="hover"
              >
                Let's talk
                <ArrowUpRight size={14} strokeWidth={1.6} />
              </MagneticButton>
            </div>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-paper/20 lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[49] flex flex-col justify-between bg-navy px-6 pb-10 pt-28 lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <nav className="flex flex-col" aria-label="Sections">
              {siteConfig.nav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.to || item.href}
                  onClick={(event) => {
                    if (item.to) {
                      event.preventDefault();
                      setOpen(false);
                      navigate(item.to);
                      return;
                    }
                    go(event, item.href);
                  }}
                  className="flex items-baseline justify-between border-b border-paper/10 py-5"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * index + 0.1, duration: 0.5, ease: EASE }}
                >
                  <span className="display-sm text-[2.6rem]">{item.label}</span>
                  <span className="label text-paper/35">{item.index}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <div className="hairline" />
              <p className="label text-paper/45">{siteConfig.brand.descriptor}</p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="block text-lg text-paper underline-sweep"
              >
                {siteConfig.contact.email}
              </a>
              <p className="label-sm text-paper/30">{siteConfig.contact.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
