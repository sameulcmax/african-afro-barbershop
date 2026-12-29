import BlurText from "@/components/reactbits/BlurText/BlurText";
import FadeContent from "@/components/reactbits/FadeContent/FadeContent";
import SplitText from "@/components/reactbits/SplitText/SplitText";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/data/business";
import { IMG } from "@/data/images";

export default function FinalCTA() {
  return (
    <section aria-labelledby="final-title" className="relative isolate overflow-hidden bg-navy-deep text-white">
      <img
        src={IMG.cta.src}
        width={IMG.cta.w}
        height={IMG.cta.h}
        alt="Barber giving a fresh haircut"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover object-[50%_30%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/95 via-navy/80 to-navy-deep/50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_80%_at_0%_100%,rgba(8,127,145,0.5),transparent_65%)]" />
      <div aria-hidden className="absolute bottom-0 right-0 -z-10 h-2/3 w-3 bg-brand-red sm:w-4" />

      <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 sm:py-32 lg:px-14 lg:py-44">
        <h2 id="final-title" aria-label="Look good. Feel good. Stay fresh." className="text-[clamp(3rem,10.5vw,10rem)] leading-[0.9]">
          <span aria-hidden className="block">
            <SplitText textAlign="left" text="LOOK GOOD." tag="span" splitType="chars" effect="rise" mask delay={35} duration={0.9} />
            <br />
            <span className="text-teal-bright">
              <SplitText textAlign="left" text="FEEL GOOD." tag="span" splitType="chars" effect="rise" mask delay={35} duration={0.9} />
            </span>
            <br />
            <SplitText textAlign="left" text="STAY FRESH." tag="span" splitType="chars" effect="rise" mask delay={35} duration={0.9} />
          </span>
        </h2>
        <div className="mt-6 max-w-xl text-lg text-white/80 sm:text-xl">
          <BlurText text="Your style deserves attention. Visit African Afro Barbershop in Bolingbrook, Illinois." animateBy="words" delay={60} className="flex-wrap" />
        </div>
        <FadeContent duration={1} delay={0.3}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {BUSINESS.phones.map((p, i) => (
              <Button key={p.href} href={p.href} variant={i === 0 ? "red" : "ghost"} icon="phone" cursorLabel="CALL">
                Call {p.display}
              </Button>
            ))}
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
