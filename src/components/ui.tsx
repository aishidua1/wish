import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { priorityMeta } from "@/lib/constants";
import type { Priority } from "@/lib/types";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-ink/85",
  secondary: "border border-ink text-ink hover:bg-paper-2",
  ghost: "text-ink underline-offset-4 hover:underline",
};

const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors disabled:opacity-40";

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={`${buttonBase} ${variants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${buttonBase} ${variants[variant]} ${className}`} {...props} />;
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

export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea rows={3} {...props} className={`${inputClass} py-2.5 ${props.className ?? ""}`} />;
}

/** Priority shown as text plus filled dots — never color alone. */
export function PriorityTag({ priority }: { priority: Priority }) {
  const { label, rank } = priorityMeta(priority);
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <span aria-hidden className="flex gap-0.5">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={`size-1.5 rounded-full border border-ink ${n <= rank ? "bg-ink" : ""}`}
          />
        ))}
      </span>
      {label}
    </span>
  );
}

export function PageHeader({
  title,
  eyebrow,
  action,
}: {
  title: string;
  eyebrow?: string;
  action?: ReactNode;
}) {
  return (
    <header className="flex items-end justify-between gap-4 pb-6 pt-2">
      <div>
        {eyebrow && <p className="text-xs uppercase tracking-widest text-muted">{eyebrow}</p>}
        <h1 className="font-display text-4xl leading-tight">{title}</h1>
      </div>
      {action}
    </header>
  );
}

export function BackLink({ href, label = "Back" }: { href: string; label?: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center gap-1 text-sm text-muted hover:text-ink">
      <span aria-hidden>←</span> {label}
    </Link>
  );
}

/** Marks an unbuilt piece of a screen. Remove as features land. */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed border-line-strong px-3 py-2 font-mono text-[11px] leading-relaxed text-muted">
      TODO · {children}
    </p>
  );
}
