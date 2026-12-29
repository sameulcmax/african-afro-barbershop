import ScrollExpand from "@/components/reactbits/ScrollExpand/ScrollExpand";
import { IMG } from "@/data/images";
import { useIsTabletUp, useReducedMotion } from "@/hooks/useMedia";

const LINES = ["THE RIGHT CUT.", "THE RIGHT FEEL.", "THE RIGHT PLACE."];

/**
 * Cinematic image transition: the original interior photograph starts as a
 * contained frame and expands to full-bleed while the statement fades in.
 * Uses a sticky track (no scroll-jacking) — the page keeps scrolling natively.
 */
export default function Experience() {
  const tablet = useIsTabletUp();
  const reduce = useReducedMotion();

  return (
    <section id="experience" aria-label="The right cut, the right feel, the right place" className="relative bg-navy-deep">
      <ScrollExpand
        src={IMG.interior.src}
        alt="African Afro Barbershop interior with barber stations, mirrors and teal walls"
        useWindowScroll
        enabled={!reduce}
        startWidth={tablet ? 40 : 78}
        startHeight={tablet ? 54 : 46}
        startRadius={tablet ? 4 : 2}
        endRadius={0}
        mediaZoom={tablet ? 1.3 : 1.15}
        scrollDistance={tablet ? 1.0 : 0.85}
        holdDistance={0.3}
        smoothing={0.12}
        overlayScrim={0.72}
        scrollHint="SCROLL TO EXPAND"
        className="!h-auto"
      >
        <p className="mb-6 font-condensed text-xs uppercase tracking-[0.4em] text-teal-bright sm:text-sm">
          <span aria-hidden className="mr-3 inline-block size-2 rotate-45 bg-brand-red" />
          African Afro Barbershop
        </p>
        <h2 aria-label="The right cut. The right feel. The right place." className="text-[clamp(2.4rem,8.4vw,8rem)] leading-[0.92] text-white">
          {LINES.map((l, i) => (
            <span key={l} aria-hidden className={`block ${i === 1 ? "text-teal-bright" : ""}`}>
              {l}
            </span>
          ))}
        </h2>
        <span aria-hidden className="mt-8 block h-1 w-24 bg-brand-red" />
      </ScrollExpand>
    </section>
  );
}
