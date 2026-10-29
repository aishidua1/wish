import type { ReactNode } from "react";

/*
 * Hand-drawn style line art (inspo: single-weight ink drawings of gifts,
 * cakes, coupes, ornaments). Every drawing is plain SVG stroked in
 * currentColor, so it follows the text color and stays crisp at any size.
 */

/** Icing drips along the front edge of a cake tier seen from the front (an ellipse). */
function drips(cx: number, cy: number, rx: number, ry: number, n: number) {
  const front = (x: number) => cy + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
  const step = (2 * rx) / n;
  let d = `M${cx - rx} ${cy}`;
  for (let i = 0; i < n; i++) {
    const x0 = cx - rx + i * step;
    const xm = x0 + step / 2;
    const x1 = x0 + step;
    const depth = [6, 10, 5, 8][i % 4];
    d += ` Q${xm.toFixed(1)} ${(front(xm) + depth * 2).toFixed(1)} ${x1.toFixed(1)} ${front(x1).toFixed(1)}`;
  }
  return d;
}

/** Four-point sparkle centered on (x, y). */
function sparkle(x: number, y: number, r: number) {
  const k = r * 0.22;
  return `M${x} ${y - r}C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y}C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r}C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y}C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r}Z`;
}

/** Ribbon bow tied at (x, y), with two tails. */
function bow(x: number, y: number, s = 1) {
  const p = (dx: number, dy: number) => `${(x + dx * s).toFixed(1)} ${(y + dy * s).toFixed(1)}`;
  return [
    `M${p(0, 0)}C${p(-6, -9)} ${p(-15, -8)} ${p(-12, -1)}C${p(-10, 4)} ${p(-4, 2)} ${p(0, 0)}`,
    `M${p(0, 0)}C${p(6, -9)} ${p(15, -8)} ${p(12, -1)}C${p(10, 4)} ${p(4, 2)} ${p(0, 0)}`,
    `M${p(0, 0)}C${p(-2, 4)} ${p(-5, 8)} ${p(-8, 11)}`,
    `M${p(0, 0)}C${p(2, 4)} ${p(4, 8)} ${p(7, 12)}`,
  ].join("");
}

/** Gift box in three-quarter view with a ribbon and bow. (x, y) is the front face's top-left corner. */
function giftBox(x: number, y: number, w: number, h: number, depth: number) {
  const d = depth;
  const mid = x + w / 2;
  return [
    `M${x} ${y}h${w}v${h}H${x}Z`,
    `M${x} ${y}l${d} ${-d * 0.75}h${w}l${-d} ${d * 0.75}`,
    `M${x + w} ${y}l${d} ${-d * 0.75}v${h}l${-d} ${d * 0.75}`,
    `M${mid - 2} ${y}v${h}M${mid + 2} ${y}v${h}`,
    `M${mid - 2} ${y}l${d} ${-d * 0.75}M${mid + 2} ${y}l${d} ${-d * 0.75}`,
    bow(mid + d / 2, y - (d * 0.75) / 2, w / 50),
  ].join("");
}

const CAKE = [
  // plate
  "M12 106c0-5 30-8 68-8s68 3 68 8-30 8-68 8-68-3-68-8Z",
  // bottom tier
  "M30 66c0-4 22-7 50-7s50 3 50 7-22 7-50 7-50-3-50-7Z",
  "M30 66v34c0 4 22 7 50 7s50-3 50-7V66",
  drips(80, 66, 50, 7, 12),
  // top tier
  "M52 40c0-3 12-5 28-5s28 2 28 5-12 5-28 5-28-2-28-5Z",
  "M52 40v22c0 3 12 5 28 5s28-2 28-5V40",
  drips(80, 40, 28, 5, 7),
  // candles and flames
  "M66 38V20h4v18M78 37V16h4v21M90 38V20h4v18",
  "M68 17c-3-3-1-7 0-10 1 3 3 7 0 10ZM80 13c-3-3-1-7 0-10 1 3 3 7 0 10ZM92 17c-3-3-1-7 0-10 1 3 3 7 0 10Z",
  sparkle(22, 30, 7),
  sparkle(140, 22, 5),
  sparkle(132, 46, 3),
].join("");

const ORNAMENTS = [
  // strings from the top edge, tied with bows
  "M54 0v40M108 0v20M138 0v12",
  bow(54, 14, 0.9),
  bow(108, 8, 0.7),
  // large bauble
  "M48 40h12v7H48Z",
  "M54 47c-14 0-26 11-26 25s12 26 26 26 26-12 26-26-12-25-26-25Z",
  "M30 66c14 6 34 6 48 0M29 77c14 6 36 6 50 0",
  // small bauble
  "M103 20h10v6h-10Z",
  "M108 26c-10 0-17 8-17 17s7 17 17 17 17-8 17-17-7-17-17-17Z",
  "M96 36c6 4 18 4 24 0",
  // tiny bauble
  "M134 12h8v5h-8Z",
  "M138 17c-6 0-10 5-10 10s4 10 10 10 10-5 10-10-4-10-10-10Z",
  sparkle(20, 24, 6),
  sparkle(132, 70, 7),
  sparkle(86, 96, 4),
].join("");

const COUPE = [
  "M-22 0c0-3 10-5 22-5s22 2 22 5-10 5-22 5-22-2-22-5Z",
  "M-22 0c2 14 12 19 22 19S20 14 22 0",
  "M-17 6c9 3 25 3 34 0",
  "M-1.5 19v36M1.5 19v36",
  "M-15 59c0-3 7-4 15-4s15 1 15 4-7 4-15 4-15-1-15-4Z",
].join("");

const CAP = [
  // mortarboard
  "M80 18 134 36 80 54 26 36Z",
  "M46 43v18c10 9 58 9 68 0V43",
  // tassel
  "M80 36c16 2 30 6 40 10v20",
  "M120 66c-3 4-4 10-4 14M120 66c0 4 0 10 1 14M120 66c3 4 4 10 4 14",
  // rolled diploma
  "M24 88 70 72M28 99l46-16",
  "M24 88c-3 1-4 5-3 8s3 4 7 3",
  "M70 72c-3 1-4 5-3 8s4 4 7 3c3-1 4-5 3-8s-4-4-7-3Z",
  bow(48, 86, 0.6),
  sparkle(142, 76, 6),
  sparkle(22, 26, 5),
].join("");

const BABY = [
  // rattle
  "M58 22c-14 0-24 10-24 23s10 23 24 23 24-10 24-23-10-23-24-23Z",
  "M38 36c12 5 28 5 40 0M36 52c13 5 31 5 44 0",
  "M72 62 98 92M76 58l26 30",
  "M106 88c-5-4-12-3-15 2s-2 12 3 15 12 2 15-3 1-10-3-14Z",
  bow(78, 66, 0.6),
  // moon and stars
  "M128 16c-10 3-14 16-7 24 6 7 17 6 22-1-10 2-19-9-15-23Z",
  sparkle(112, 52, 5),
  sparkle(146, 56, 4),
  sparkle(22, 92, 6),
].join("");

const GIFTS = [
  giftBox(28, 60, 54, 44, 12),
  giftBox(98, 78, 32, 26, 8),
  "M10 106h140",
  sparkle(132, 30, 7),
  sparkle(20, 34, 5),
].join("");

const DRAWINGS = {
  "birthday-cake": <path d={CAKE} />,
  "holiday-ornaments": <path d={ORNAMENTS} />,
  "wedding-champagne": (
    <>
      <path d={COUPE} transform="translate(52 40) rotate(-16)" />
      <path d={COUPE} transform="translate(110 36) rotate(14)" />
      {/* bow tied around the right glass's stem, 34 units down the rotated stem */}
      <path d={bow(110 - 34 * Math.sin((14 * Math.PI) / 180), 36 + 34 * Math.cos((14 * Math.PI) / 180), 0.8)} />
      <path d={[sparkle(80, 10, 6), sparkle(134, 14, 4), sparkle(26, 26, 5)].join("")} />
    </>
  ),
  graduation: <path d={CAP} />,
  baby: <path d={BABY} />,
  "gift-box": <path d={GIFTS} />,
} satisfies Record<string, ReactNode>;

export type DrawingName = keyof typeof DRAWINGS;

export function Drawing({
  name,
  className = "",
  label,
}: {
  name: DrawingName;
  className?: string;
  /** Accessible description; omit for decoration. */
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 120"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`overflow-visible ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {DRAWINGS[name]}
    </svg>
  );
}

const DOODLE_TILE = [
  sparkle(30, 34, 7),
  bow(150, 44, 0.8),
  giftBox(52, 132, 20, 16, 5),
  sparkle(178, 168, 4),
  "M120 108c-5 0-9 4-9 9s4 9 9 9 9-4 9-9-4-9-9-9ZM117 105h6v3h-6Z",
  sparkle(100, 206, 5),
  "M206 92a1.5 1.5 0 1 0 0.1 0Z",
  "M14 196a1.5 1.5 0 1 0 0.1 0Z",
].join("");

/** Faint scattered doodles behind every page. */
export function Doodles() {
  return (
    <svg aria-hidden className="pointer-events-none fixed inset-0 -z-10 size-full text-ink/[0.07]">
      <defs>
        <pattern id="doodles" width="220" height="220" patternUnits="userSpaceOnUse">
          <path
            d={DOODLE_TILE}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#doodles)" />
    </svg>
  );
}
