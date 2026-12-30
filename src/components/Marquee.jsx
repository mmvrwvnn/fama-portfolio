export default function Marquee({ items = [], className = "" }) {
  return (
    <div className={`overflow-hidden border-y border-paper/10 py-4 ${className}`} aria-hidden="true">
      <div className="marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item, index) => (
              <span key={`${copy}-${index}`} className="flex items-center gap-7 px-7">
                <span className="label whitespace-nowrap text-paper/55">{item}</span>
                <span className="h-[3px] w-[3px] rounded-full bg-ice" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
