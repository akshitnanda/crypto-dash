import type { HTMLAttributes } from "react";
import { cx } from "@/src/lib/formatters";

const toneClasses = {
  neutral: "border-white/10 bg-white/[0.08] text-slate-200",
  success: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
  danger: "border-rose-400/20 bg-rose-400/10 text-rose-200",
  warning: "border-amber-400/20 bg-amber-400/10 text-amber-100",
} as const;

interface StatusPillProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: keyof typeof toneClasses;
}

export function StatusPill({
  className,
  tone = "neutral",
  ...props
}: StatusPillProps) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-[0.18em] uppercase",
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
