import { lazy, Suspense, type ReactNode } from "react";
import { Phone } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent/AnimatedContent";
import BlurText from "@/components/reactbits/BlurText/BlurText";
import SplitText from "@/components/reactbits/SplitText/SplitText";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import { BUSINESS } from "@/data/business";
import { useFinePointer, useReducedMotion } from "@/hooks/useMedia";
import { cn } from "@/utils/cn";

const GlowCursor = lazy(() => import("@/components/reactbits/GlowCursor/GlowCursor"));
const ElectricBorder = lazy(() => import("@/components/reactbits/ElectricBorder/ElectricBorder"));

function PhoneBlock({ phone, label, primary }: { phone: (typeof BUSINESS.phones)[number]; label: string; primary?: boolean }) {
  const inner = (
    <a
      href={phone.href}
      data-cursor-label="CALL"
      className={cn(
        "cursor-target group relative flex min-h-[170px] flex-col justify-between p-6 transition-colors duration-300 sm:min-h-[210px] sm:p-8",
        primary ? "bg-navy-deep/80 hover:bg-teal/20" : "border border-white/20 bg-navy/60 hover:border-teal-bright hover:bg-teal/20",
      )}
    >
      <span className="flex items-center justify-between font-condensed text-xs uppercase tracking-[0.32em] text-teal-bright">
        {label}
        <Phone className="size-5 transition-transform duration-300 group-hover:rotate-12" aria-hidden />
      </span>
      <span className="block font-display text-[clamp(2.2rem,5.2vw,4.4rem)] leading-none tracking-wide text-white">{phone.display}</span>
      <span className="font-condensed text-xs uppercase tracking-[0.25em] text-white/60 transition-colors group-hover:text-white">Tap to call →</span>
    </a>
  );
  return <FancyBorder enabled={Boolean(primary)}>{inner}</FancyBorder>;
}

function FancyBorder({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  if (!enabled) return <>{children}</>;
  if (!fine || reduce) return <div className="border-2 border-teal-bright">{children}</div>;
  return (
    <Suspense fallback={<div className="border-2 border-teal-bright">{children}</div>}>
      <ElectricBorder color="#12A6A8" glowColor="#12A6A8" borderRadius={0} speed={0.8} chaos={0.5} thickness={2} intensity={0.9}>
        {children}
      </ElectricBorder>
    </Suspense>
  );
}

export default function Contact() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const glow = fine && !reduce;

  const body = (
    <div className="relative mx-auto max-w-[1500px] px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36">
      <Eyebrow className="text-teal-bright">Contact</Eyebrow>
      <h2 id="contact-title" aria-label="Your next fresh look starts here." className="mt-6 max-w-[16ch] text-[clamp(2.8rem,9vw,8.4rem)] leading-[0.92] text-white">
        <span aria-hidden className="block">
          <SplitText textAlign="left" text="YOUR NEXT" tag="span" splitType="words" effect="rise" mask delay={70} duration={0.9} />
          <br />
          <span className="text-teal-bright">
            <SplitText textAlign="left" text="FRESH LOOK" tag="span" splitType="words" effect="rise" mask delay={70} duration={0.9} />
          </span>
          <br />
          <SplitText textAlign="left" text="STARTS HERE." tag="span" splitType="words" effect="rise" mask delay={70} duration={0.9} />
        </span>
      </h2>
      <div className="mt-6 max-w-xl text-lg text-white/75">
        <BlurText text="Ready to refresh your style? Get in touch with African Afro Barbershop today." animateBy="words" delay={60} className="flex-wrap" />
      </div>

      <AnimatedContent distance={60} duration={1} className="mt-12">
        <div className="grid gap-5 md:grid-cols-2 md:gap-8">
          <PhoneBlock phone={BUSINESS.phones[0]} label="Primary" primary />
          <PhoneBlock phone={BUSINESS.phones[1]} label="Secondary" />
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={BUSINESS.phones[0].href} variant="red" icon="phone" cursorLabel="CALL">
            Call Now
          </Button>
          <Button href={BUSINESS.directions} target="_blank" rel="noopener noreferrer" variant="ghost" cursorLabel="GO">
            Get Directions
          </Button>
        </div>
      </AnimatedContent>
    </div>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-navy-deep">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_15%_100%,rgba(8,127,145,0.35),transparent_60%),radial-gradient(60%_50%_at_95%_0%,rgba(215,45,69,0.18),transparent_60%)]" />
      <div aria-hidden className="pattern-kente absolute inset-x-0 top-0 h-[5px]" />
      {glow ? (
        <Suspense fallback={body}>
          <GlowCursor color="#12A6A8" secondaryColor="#087F91" intensity={0.55} glow={0.6} trailWidth={0.5} linger={0.8} grain={0} quality="medium" maxDevicePixelRatio={1.5} className="!h-auto">
            {body}
          </GlowCursor>
        </Suspense>
      ) : (
        body
      )}
    </section>
  );
}
