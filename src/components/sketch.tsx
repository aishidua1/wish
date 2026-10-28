/**
 * Reserved slot for a hand-drawn line illustration.
 *
 * The PRD asks for clear, reusable places for line art without inventing an
 * illustration style yet. Every drawing in the app goes through this component,
 * keyed by `name`, so dropping in the real art later is one change: map each
 * name to an SVG in /public/sketches and render it here.
 */
export function Sketch({
  name,
  className = "",
  label,
}: {
  name: string;
  className?: string;
  /** Accessible description once the real drawing exists. */
  label?: string;
}) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-sketch={name}
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-dashed border-line-strong bg-paper-2 ${className}`}
    >
      <svg className="absolute inset-0 size-full text-line" aria-hidden>
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" />
      </svg>
      <span className="relative rounded bg-paper-2 px-1.5 font-mono text-[10px] text-muted">
        sketch: {name}
      </span>
    </div>
  );
}
