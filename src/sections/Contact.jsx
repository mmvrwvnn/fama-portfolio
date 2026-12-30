import { ArrowUpRight, ArrowUp } from "lucide-react";
import { siteConfig, sectionNumbers } from "../data/siteConfig";
import { socialLinks } from "../data/socialLinks";
import Reveal from "../components/Reveal";
import { scrollToTop } from "../lib/scroll";

export default function Contact() {
  const { contact, footer, brand } = siteConfig;

  return (
    <section id="contact" className="relative overflow-hidden pt-20 md:pt-28">
      <div className="shell">
        <Reveal>
          <div className="hairline" />
        </Reveal>

        <Reveal className="flex flex-col gap-4 pt-5 md:flex-row md:items-baseline md:justify-between">
          <div className="flex items-baseline gap-4">
            <span className="label text-paper/35">{sectionNumbers.contact}</span>
            <span className="label">Contact</span>
          </div>
          <p className="label-sm max-w-sm text-paper/30 md:text-right">{contact.note}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="display mt-10 md:mt-14">
            {contact.headline.map((line, index) => {
              const isLast = index === contact.headline.length - 1;
              const text = isLast && line.endsWith(".") ? line.slice(0, -1) : line;
              return (
                <span className="block" key={line}>
                  {text}
                  {isLast ? <span className="text-ice">.</span> : null}
                </span>
              );
            })}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="body-copy mt-8 max-w-md">{contact.support}</p>
        </Reveal>

        <div className="mt-16 grid gap-10 border-t border-paper/10 pt-10 md:mt-24 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="label text-paper/35">Email</p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-3 inline-block text-[1.35rem] tracking-[-0.02em] underline-sweep md:text-[1.6rem]"
              data-cursor="hover"
            >
              {contact.email}
            </a>
            {contact.emailPlaceholder ? (
              <p className="label-sm mt-2 text-paper/25">Placeholder address</p>
            ) : null}
          </div>

          <div className="md:col-span-3">
            <p className="label text-paper/35">Location</p>
            <p className="mt-3 text-[1.05rem] text-paper/80">{contact.location}</p>
            {contact.locationPlaceholder ? (
              <p className="label-sm mt-2 text-paper/25">Unconfirmed</p>
            ) : null}
          </div>

          <div className="md:col-span-4">
            <p className="label text-paper/35">Elsewhere</p>
            <ul className="mt-3 space-y-2">
              {socialLinks.map((social) => (
                <li key={social.label} className="flex items-baseline justify-between gap-4">
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-2 text-[1.05rem] text-paper/85 transition-colors hover:text-ice"
                    >
                      {social.label}
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.6}
                        className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  ) : (
                    <span className="text-[1.05rem] text-paper/55">{social.label}</span>
                  )}
                  <span className="label-sm text-paper/25">
                    {social.href ? social.handle : "link pending"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-paper/10 py-7 md:mt-20 md:flex-row md:items-center md:justify-between">
          <p className="label-sm text-paper/30">{footer.copyright}</p>
          <p className="label-sm max-w-md text-paper/25">{footer.notice}</p>
          <button
            type="button"
            onClick={() => scrollToTop(false)}
            className="group flex items-center gap-2 label text-paper/45 transition-colors hover:text-ice"
            data-cursor="hover"
          >
            Back to top
            <ArrowUp
              size={14}
              strokeWidth={1.6}
              className="transition-transform duration-500 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>

      <div className="band-navy relative select-none overflow-hidden" aria-hidden="true">
        <div className="shell">
          <span className="block translate-y-[0.14em] text-[27vw] font-extrabold leading-[0.72] tracking-[-0.055em] text-paper/[0.07]">
            {brand.name}
          </span>
        </div>
      </div>
    </section>
  );
}
