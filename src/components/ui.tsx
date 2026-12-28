import { Link } from "react-router";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet" | "ghost";

// Hover states are deliberately strong (lift, invert, tint) so it's always clear what's clickable.
const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:-translate-y-0.5 hover:bg-ink/90 hover:shadow-lg hover:shadow-ink/25",
  secondary: "border border-ink text-ink hover:bg-ink hover:text-paper",
  /** Low-emphasis or destructive actions: muted until hovered. */
  quiet: "border border-line-strong text-muted hover:border-ink hover:bg-ink hover:text-paper",
  ghost: "text-ink underline-offset-4 hover:bg-ink/[0.06] hover:underline",
};

const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-150 active:translate-y-0 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 motion-reduce:transform-none";

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={`${buttonBase} ${variants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  ...props
}: Omit<ComponentProps<typeof Link>, "to"> & { href: string; variant?: Variant }) {
  return <Link to={href} className={`${buttonBase} ${variants[variant]} ${className}`} {...props} />;
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </label>
  );
}

export const inputClass =
  "min-h-11 w-full rounded-xl border border-line-strong bg-paper px-3.5 text-base placeholder:text-muted focus:border-ink focus:outline-none";

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}

export function Select(props: ComponentProps<"select">) {
  // Own arrow: the browser's sits against the edge and ignores padding.
  return (
    <span className="relative block">
      <select {...props} className={`${inputClass} appearance-none pr-10 ${props.className ?? ""}`} />
      <svg aria-hidden viewBox="0 0 12 12" className="pointer-events-none absolute right-4 top-1/2 size-3 -translate-y-1/2">
        <path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea rows={3} {...props} className={`${inputClass} py-2.5 ${props.className ?? ""}`} />;
}
