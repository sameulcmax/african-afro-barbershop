import { cn } from "@/utils/cn";

export default function Logo({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <img
      src="/logo.png"
      alt="African Afro Barbershop"
      draggable={false}
      className={cn(
        "block w-auto max-w-[min(72vw,280px)] object-contain",
        compact ? "h-[50px] max-w-[min(42vw,168px)] sm:h-[54px]" : "h-[66px] sm:h-[74px]",
        className,
      )}
    />
  );
}
