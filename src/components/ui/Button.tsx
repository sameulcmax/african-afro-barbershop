import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { cn } from "@/utils/cn";

type Variant = "red" | "teal" | "ghost" | "light";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  icon?: "phone" | "arrow" | null;
  cursorLabel?: string;
  children: ReactNode;
}

const VARIANTS: Record<Variant, string> = {
  red: "bg-brand-red text-white hover:bg-white hover:text-navy-deep",
  teal: "bg-teal text-white hover:bg-teal-bright",
  ghost: "border border-white/40 text-white hover:border-teal-bright hover:bg-teal-bright/15",
  light: "border border-navy/30 text-navy hover:border-teal hover:bg-teal hover:text-white",
};

/** Sharp-edged, editorial CTA with a sliding fill. Registers as a Target Cursor target. */
export default function Button({
  variant = "red",
  icon = "arrow",
  cursorLabel,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <a
      data-cursor-label={cursorLabel}
      className={cn(
        "cursor-target group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-6 py-3.5",
        "font-condensed text-[0.95rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300",
        (variant === "red" || variant === "teal") &&
          "[clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]",
        VARIANTS[variant],
        className,
      )}
      {...rest}
    >
      {icon === "phone" && <Phone className="size-4 shrink-0" aria-hidden />}
      <span className="relative">{children}</span>
      {icon === "arrow" && (
        <ArrowUpRight
          className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      )}
    </a>
  );
}
