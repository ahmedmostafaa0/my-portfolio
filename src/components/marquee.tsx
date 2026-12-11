import { cn } from "@/lib/cn";

interface MarqueeProps {
  items: readonly string[];
  className?: string;
  highlighted?: boolean;
}

/**
 * Infinite ticker. The track is duplicated once for a seamless -50% loop;
 * the copy is aria-hidden and the whole strip is decorative (the same facts
 * appear in real headings/body copy).
 */
export function Marquee({ items, className, highlighted = false }: MarqueeProps) {
  const row = (
    <>
      {items.map((item, i) => (
        <span key={i} className="whitespace-nowrap px-2">
          {item} <span aria-hidden="true">✦</span>{" "}
        </span>
      ))}
    </>
  );

  return (
    <div
      aria-hidden="true"
      className={cn(
        "overflow-hidden border-ink py-2.5 font-mono text-[0.8rem] font-bold tracking-[0.08em] uppercase",
        highlighted
          ? "border-t-[3px] border-case-yellow bg-case-red text-case-cream"
          : "border-b-[3px] bg-ink text-paper",
        className,
      )}
    >
      <div className="marquee-track flex w-max">
        <span className={cn(highlighted && "text-case-yellow")}>
          {row}
          {row}
        </span>
        <span className={cn(highlighted && "text-case-yellow")}>
          {row}
          {row}
        </span>
      </div>
    </div>
  );
}
