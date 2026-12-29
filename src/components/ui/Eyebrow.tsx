import { cn } from "@/utils/cn";

/** Small editorial label with a red tick and teal rule. */
export default function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-condensed text-xs font-medium uppercase tracking-[0.32em] sm:text-sm",
        className,
      )}
    >
      <span aria-hidden className="inline-block h-2.5 w-2.5 rotate-45 bg-brand-red" />
      <span>{children}</span>
      <span aria-hidden className="hidden h-px w-14 bg-teal-bright sm:inline-block" />
    </p>
  );
}
