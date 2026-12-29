import { lazy, Suspense, useRef } from "react";
import { Baby, Crosshair, Flame, Scissors, ShieldCheck, Sparkles } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent/AnimatedContent";
import type { MagicBentoItem } from "@/components/reactbits/MagicBento/MagicBento";
import VariableProximity from "@/components/reactbits/VariableProximity/VariableProximity";
import Eyebrow from "@/components/ui/Eyebrow";
import { useFinePointer, useReducedMotion } from "@/hooks/useMedia";

const MagicBento = lazy(() => import("@/components/reactbits/MagicBento/MagicBento"));

const BENEFITS = [
  { n: "01", title: "Precision Haircuts", text: "Cuts shaped around your style.", Icon: Scissors, span: 2 },
  { n: "02", title: "Clean Fades", text: "Smooth blends, crisp finish.", Icon: Sparkles, span: 1 },
  { n: "03", title: "Professional Grooming", text: "Detail in every service.", Icon: ShieldCheck, span: 1 },
  { n: "04", title: "Sharp Lineups", text: "Edges that frame the look.", Icon: Crosshair, span: 1 },
  { n: "05", title: "Classic Shaves", text: "Hot towel, smooth and refreshed.", Icon: Flame, span: 1 },
  { n: "06", title: "Cuts for All Ages", text: "From kids to grown-ups.", Icon: Baby, span: 2 },
] as const;

const items: MagicBentoItem[] = BENEFITS.map((b) => ({
  id: b.n,
  colSpan: b.span,
  rowSpan: 1,
  content: (
    <div className="flex h-full min-h-[190px] flex-col justify-between">
      <div className="flex items-start justify-between">
        <span className="font-display text-[5.5rem] leading-[0.8] text-outline text-teal-bright sm:text-[7rem]" style={{ WebkitTextStroke: "1.5px #12A6A8" }}>
          {b.n}
        </span>
        <b.Icon className="mt-1 size-6 text-white/70" aria-hidden strokeWidth={1.6} />
      </div>
      <div>
        <h3 className="font-display text-[1.7rem] uppercase leading-[1] tracking-wide text-white sm:text-[2.1rem]">{b.title}</h3>
        <p className="mt-2 text-sm text-white/65">{b.text}</p>
      </div>
    </div>
  ),
}));

const BENTO_THEME = {
  "--mb-surface": "linear-gradient(180deg, #14364a 0%, #0d2332 100%)",
  "--mb-edge": "rgba(18,166,168,0.22)",
  "--mb-ink": "#ffffff",
  "--mb-muted": "rgba(255,255,255,0.7)",
} as React.CSSProperties;

export default function WhyChooseUs() {
  const headRef = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();

  return (
    <section id="details" aria-labelledby="details-title" className="relative overflow-hidden bg-navy py-20 text-white sm:py-28 lg:py-36">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-0 h-[520px] w-[520px] rounded-full bg-teal/25 blur-[120px]" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <AnimatedContent distance={40} duration={0.9}>
          <Eyebrow className="text-teal-bright">The standard</Eyebrow>
        </AnimatedContent>

        <div ref={headRef} className="mt-6">
          <h2 id="details-title" className="sr-only">
            Details make the difference.
          </h2>
          <div aria-hidden className="font-condensed text-[clamp(2.7rem,9.6vw,9rem)] font-bold uppercase leading-[0.92] tracking-tight">
            {fine && !reduce ? (
              <VariableProximity
                label="DETAILS MAKE THE DIFFERENCE."
                containerRef={headRef}
                fromFontVariationSettings="'wght' 300"
                toFontVariationSettings="'wght' 700"
                fromColor="#ffffff"
                toColor="#12A6A8"
                radius={140}
                falloff="gaussian"
                className="block"
              />
            ) : (
              <>
                DETAILS MAKE
                <br />
                <span className="text-teal-bright">THE DIFFERENCE.</span>
              </>
            )}
          </div>
        </div>

        <div className="mt-12 lg:mt-20">
          <Suspense fallback={<div className="h-[600px]" />}>
            <MagicBento
              items={items}
              columns={4}
              rowHeight={250}
              gap={14}
              radius={4}
              theme="dark"
              glowColor="#12A6A8"
              enableSpotlight={fine}
              spotlightRadius={340}
              enableBorderGlow={fine}
              enableStars={false}
              enableTilt={false}
              enableMagnetism={false}
              clickEffect={fine}
              disableAnimations={reduce}
              textAutoHide={false}
              style={BENTO_THEME}
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
