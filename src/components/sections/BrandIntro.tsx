import ScrollFloat from "@/components/reactbits/ScrollFloat/ScrollFloat";
import ScrollReveal from "@/components/reactbits/ScrollReveal/ScrollReveal";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity/ScrollVelocity";
import Eyebrow from "@/components/ui/Eyebrow";

const PHRASES = ["FRESH CUTS", "CLEAN LINES", "BOLD STYLE", "PURE CONFIDENCE"];

const Diamond = () => (
  <span aria-hidden className="mx-5 inline-block size-3 -translate-y-1.5 rotate-45 bg-brand-red sm:mx-8 sm:size-4" />
);

const strip = (phrases: string[]) => (
  <span className="inline-flex items-center">
    {phrases.map((p) => (
      <span key={p} className="inline-flex items-center">
        {p}
        <Diamond />
      </span>
    ))}
  </span>
);

export default function BrandIntro() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="relative overflow-hidden bg-offwhite text-navy">
      <div className="mx-auto max-w-[1500px] px-5 pb-16 pt-20 sm:px-8 sm:pt-28 lg:px-14 lg:pb-24 lg:pt-36">
        <Eyebrow className="text-teal">Our philosophy</Eyebrow>

        <div id="intro-title" role="heading" aria-level={2} className="mt-8 font-display leading-[0.92]">
          <span className="sr-only">It's more than a haircut. It's your identity.</span>
          <span aria-hidden className="block">
            <ScrollFloat
              splitBy="words"
              effect="float"
              scrollStart="top bottom-=10%"
              scrollEnd="top 55%"
              containerClassName="block my-0! "
              textClassName="font-display! uppercase text-left! font-normal! leading-[1] text-[clamp(2.4rem,7.2vw,7rem)]! text-navy"
            >
              IT'S MORE THAN A HAIRCUT.
            </ScrollFloat>
            <span className="mt-1 block lg:ml-[10vw]">
              <ScrollFloat
                splitBy="words"
                effect="float"
                scrollStart="top bottom-=5%"
                scrollEnd="top 50%"
                containerClassName="block my-0!"
                textClassName="font-display! uppercase text-left! font-normal! leading-[1] text-[clamp(2.4rem,7.2vw,7rem)]! text-teal"
              >
                IT'S YOUR IDENTITY.
              </ScrollFloat>
            </span>
          </span>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <div className="hidden items-start gap-4 lg:col-span-3 lg:flex">
            <span aria-hidden className="mt-3 h-px w-16 bg-brand-red" />
            <p className="font-condensed text-sm uppercase tracking-[0.3em] text-navy/60">
              Bolingbrook
              <br />
              Illinois
            </p>
          </div>
          <div className="lg:col-span-8 lg:col-start-5">
            <ScrollReveal
              mode="scrub"
              splitBy="words"
              effect="fade"
              baseOpacity={0.12}
              enableBlur
              blurStrength={5}
              highlightColor="#087F91"
              containerClassName="my-0! font-body! normal-case! tracking-normal!"
              textClassName="font-body! normal-case! tracking-normal! text-[clamp(1.35rem,2.6vw,2.4rem)]! font-medium! leading-[1.3]! text-navy"
            >
              Every cut tells a story. Every detail matters. At African Afro Barbershop, we bring together precision, personal style, and professional grooming to help you look and feel your best.
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Subtle velocity marquee */}
      <div aria-label="Fresh cuts, clean lines, bold style, pure confidence" role="img" className="relative bg-navy py-5 text-white sm:py-7">
        <ScrollVelocity
          texts={[strip(PHRASES), strip([...PHRASES].reverse())]}
          velocity={38}
          damping={50}
          stiffness={400}
          numCopies={4}
          className="font-display text-[clamp(2.1rem,6vw,4.8rem)] uppercase leading-none tracking-wide"
          outlineAlternate
          skewWithVelocity={0}
          scaleWithVelocity={0}
          fadeEdges
          draggable={false}
        />
        <div aria-hidden className="pattern-kente absolute inset-x-0 bottom-0 h-[5px]" />
      </div>
    </section>
  );
}
