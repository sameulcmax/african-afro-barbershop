import { cn } from "@/utils/cn";

/** African Afro Barbershop wordmark with a kente-inspired accent. */
export default function Logo({
  tone = "light",
  compact = false,
  className,
}: {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}) {
  const ink = tone === "light" ? "text-white" : "text-navy-deep";
  return (
    <span className={cn("flex items-center gap-2.5 leading-none", className)}>
      <span
        aria-hidden
        className="relative grid size-9 shrink-0 place-items-center bg-teal [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]"
      >
        <svg viewBox="0 0 24 24" className="size-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20 12 4l8 16" />
          <path d="M8 14h8" />
        </svg>
        <span className="absolute -right-px -top-px size-2 bg-brand-red" />
      </span>
      <span className="flex flex-col gap-[3px]">
        <span className={cn("font-display uppercase tracking-[0.04em]", ink, compact ? "text-[1.05rem]" : "text-[1.3rem]")}>
          African Afro
        </span>
        <span className="font-condensed text-[0.6rem] font-medium uppercase tracking-[0.42em] text-teal-bright">
          Barbershop
        </span>
      </span>
    </span>
  );
}
