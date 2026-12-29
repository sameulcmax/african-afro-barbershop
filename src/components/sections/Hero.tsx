import { lazy, Suspense } from "react";
import { MapPin } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent/AnimatedContent";
import BlurText from "@/components/reactbits/BlurText/BlurText";
import RotatingText from "@/components/reactbits/RotatingText/RotatingText";
import SplitText from "@/components/reactbits/SplitText/SplitText";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/data/business";
import { IMG } from "@/data/images";
import { useIsDesktop, useReducedMotion } from "@/hooks/useMedia";

const Aurora = lazy(() => import("@/components/reactbits/Aurora/Aurora"));

const ROTATING = ["FADES", "LINEUPS", "BEARDS", "HOT SHAVES", "KIDS' CUTS", "FRESH CUTS"];

export default function Hero() {
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  const lineCls = "block";

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy-deep pt-[84px] text-white lg:pt-[112px]"
    >
      {/* Atmosphere: a single subtle WebGL aurora on desktop, static gradient elsewhere */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_80%_0%,#102b3a_0%,#091c29_60%)]" />
      {desktop && !reduce && (
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[75%] opacity-60">
          <Suspense fallback={null}>
            <Aurora colorStops={["#087F91", "#12A6A8", "#102B3A"]} amplitude={0.9} blend={0.6} speed={0.5} mouseInteraction={false} opacity={0.7} dpr={1} />
          </Suspense>
        </div>
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-6 top-24 -z-10 hidden select-none font-display text-[22vw] leading-none tracking-tight text-outline text-white/[0.06] lg:block"
      >
        AFRO
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-8 px-5 pb-14 sm:px-8 lg:min-h-[min(88svh,820px)] lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-14 lg:pb-20">
        {/* Image: first on mobile, right on desktop */}
        <div className="relative order-first lg:order-none lg:col-span-5 lg:col-start-8">
          <AnimatedContent trigger="mount" distance={70} scale={0.94} duration={1.3} delay={0.35} ease="power3.out" wipe="up">
            <div className="relative">
              <div aria-hidden className="absolute -bottom-3 -left-3 hidden size-full border border-teal-bright/70 sm:block lg:-bottom-5 lg:-left-5" />
              <div className="relative aspect-[5/4] overflow-hidden bg-navy sm:aspect-[16/10] lg:aspect-[4/5]">
                <img
                  src={IMG.exterior.src}
                  width={IMG.exterior.w}
                  height={IMG.exterior.h}
                  alt="African Afro Barbershop storefront on W Boughton Rd, Bolingbrook"
                  fetchPriority="high"
                  decoding="async"
                  className="size-full object-cover object-[45%_55%]"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-navy/30" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
                  <p className="flex items-center gap-2 font-condensed text-[0.7rem] uppercase tracking-[0.24em] text-white sm:text-xs">
                    <MapPin className="size-4 text-teal-bright" aria-hidden />
                    465 W Boughton Rd · Bolingbrook
                  </p>
                </div>
              </div>
              <span aria-hidden className="absolute -right-2 -top-2 size-7 bg-brand-red sm:-right-3 sm:-top-3 sm:size-9" />
            </div>
          </AnimatedContent>
        </div>

        {/* Copy */}
        <div className="relative z-10 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:pr-0">
          <AnimatedContent trigger="mount" distance={24} duration={0.8} delay={0.15}>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-condensed text-[0.7rem] font-medium uppercase tracking-[0.26em] text-teal-bright sm:text-sm sm:tracking-[0.32em]">
              <span aria-hidden className="inline-block size-2.5 rotate-45 bg-brand-red" />
              African Afro Barbershop / Bolingbrook, IL
            </p>
          </AnimatedContent>

          <h1
            id="hero-title"
            aria-label="Fresh cuts. Bold identity. No compromise."
            className="mt-5 text-[clamp(3rem,13.5vw,4.6rem)] leading-[0.95] sm:text-[clamp(3.6rem,10vw,6rem)] lg:mt-7 lg:text-[clamp(5rem,8.1vw,9.2rem)] lg:leading-[0.9]"
          >
            <span aria-hidden className="block">
              <span className={lineCls}>
                <SplitText textAlign="left" text="FRESH CUTS." tag="span" splitType="chars" effect="rise" mask trigger="load" delay={28} duration={1} staggerFrom="start" />
              </span>
              <span className={`${lineCls} text-teal-bright`}>
                <SplitText textAlign="left" text="BOLD IDENTITY." tag="span" splitType="chars" effect="rise" mask trigger="load" delay={28} duration={1} />
              </span>
              <span className={lineCls}>
                <SplitText textAlign="left" text="NO COMPROMISE" tag="span" splitType="chars" effect="rise" mask trigger="load" delay={28} duration={1} />
                <span className="text-brand-red">.</span>
              </span>
            </span>
          </h1>

          <AnimatedContent trigger="mount" distance={30} duration={0.9} delay={0.9}>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-3 font-condensed text-[1.15rem] font-semibold uppercase tracking-[0.18em] text-white sm:text-2xl">
              <span className="text-white/60">We do</span>
              <span className="relative inline-flex min-w-[9ch] overflow-hidden border-b-2 border-brand-red pb-0.5 text-teal-bright">
                <RotatingText texts={ROTATING} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-110%", opacity: 0 }} transition={{ type: "tween", duration: 0.5, ease: "easeOut" }} animatePresenceMode="popLayout" rotationInterval={2400} splitBy="characters" staggerDuration={0.02} />
              </span>
            </p>
          </AnimatedContent>

          <div className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            <BlurText
              text="Precision haircuts, sharp fades, detailed grooming, and a fresh look that speaks for itself."
              animateBy="words"
              delay={60}
              direction="bottom"
              className="flex-wrap"
            />
          </div>

          <AnimatedContent trigger="mount" distance={30} duration={0.9} delay={1.3}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={BUSINESS.phones[0].href} variant="red" icon="phone" cursorLabel="CALL">
                Call Now
              </Button>
              <Button href="#services" variant="ghost" cursorLabel="EXPLORE">
                Explore Services
              </Button>
            </div>
          </AnimatedContent>

          <a
            href="#intro"
            className="cursor-target mt-10 hidden items-center gap-4 font-condensed text-[0.7rem] uppercase tracking-[0.35em] text-white/60 transition-colors hover:text-white sm:inline-flex"
          >
            <span aria-hidden className="scroll-cue-line relative h-12 w-px overflow-hidden bg-white/20" />
            Scroll to discover
          </a>
        </div>
      </div>
      <div aria-hidden className="pattern-kente h-[6px] w-full" />
    </section>
  );
}
