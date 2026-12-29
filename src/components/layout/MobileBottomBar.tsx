import { MapPin, Phone, Scissors } from "lucide-react";
import { BUSINESS } from "@/data/business";

const ITEMS = [
  { label: "Call", href: BUSINESS.phones[0].href, Icon: Phone, ext: false },
  { label: "Services", href: "#services", Icon: Scissors, ext: false },
  { label: "Directions", href: BUSINESS.directions, Icon: MapPin, ext: true },
] as const;

/** Fixed CALL | SERVICES | DIRECTIONS action bar for phones & small tablets. */
export default function MobileBottomBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-brand-red bg-navy-deep pb-safe md:hidden"
    >
      <ul className="grid grid-cols-3">
        {ITEMS.map(({ label, href, Icon, ext }, i) => (
          <li key={label} className={i > 0 ? "border-l border-white/10" : ""}>
            <a
              href={href}
              {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex h-[58px] flex-col items-center justify-center gap-1 font-condensed text-[0.72rem] font-medium uppercase tracking-[0.22em] text-white transition-colors active:bg-teal"
            >
              <Icon className="size-[18px] text-teal-bright" aria-hidden />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
