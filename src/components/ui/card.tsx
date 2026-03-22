import type { HTMLAttributes } from "react";
import { cx } from "@/src/lib/formatters";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cx(
        "relative rounded-[28px] border border-white/10 bg-white/[0.055] p-5 shadow-[0_24px_80px_rgba(2,6,23,0.34)] backdrop-blur-xl",
        className,
      )}
      {...props}
    />
  );
}
