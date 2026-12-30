import Reveal from "./Reveal";

export default function SectionHeading({ index, label, title, description, className = "" }) {
  return (
    <div className={className}>
      <Reveal>
        <div className="hairline" />
      </Reveal>
      <Reveal delay={0.05}>
        <div className="flex flex-col gap-5 pt-5 md:flex-row md:items-baseline md:justify-between md:gap-12">
          <div className="flex items-baseline gap-4">
            <span className="label text-paper/35">{index}</span>
            <span className="label">{label}</span>
          </div>
          {description ? (
            <p className="body-copy max-w-md md:text-right">{description}</p>
          ) : null}
        </div>
      </Reveal>
      {title ? (
        <Reveal delay={0.1}>
          <h2 className="heading-lg mt-10 max-w-4xl md:mt-14">{title}</h2>
        </Reveal>
      ) : null}
    </div>
  );
}
