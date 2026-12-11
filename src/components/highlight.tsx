import type { ReactNode } from "react";

/**
 * Renders CV bullet text where **double-starred** spans become
 * marker-highlighted (paper-yellow) text — the prototype's emphasis device,
 * kept data-driven so content stays in one typed file.
 */
export function Highlight({ text }: { text: string }): ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="hl font-bold">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
