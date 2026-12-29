import DecryptedText from "@/components/reactbits/DecryptedText/DecryptedText";
import FadeContent from "@/components/reactbits/FadeContent/FadeContent";
import SplitText from "@/components/reactbits/SplitText/SplitText";
import TiltedCard from "@/components/reactbits/TiltedCard/TiltedCard";
import Button from "@/components/ui/Button";
import { IMG } from "@/data/images";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-white py-20 text-navy sm:py-28 lg:py-36">
      <div aria-hidden className="absolute right-0 top-0 hidden h-full w-[34%] bg-offwhite lg:block" />
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-14">
        {/* Original interior photograph — preserved, only softly framed */}
        <FadeContent effect="develop" duration={1.2} className="lg:col-span-7">
          <div className="relative">
            <div aria-hidden className="absolute -left-3 -top-3 size-24 border-l-4 border-t-4 border-brand-red sm:-left-5 sm:-top-5 sm:size-32" />
            <div className="relative aspect-[3/2] w-full">
              <TiltedCard
                imageSrc={IMG.interior.src}
                altText="Inside African Afro Barbershop: barber stations, mirrors, teal walls, chairs and flooring"
                captionText="Inside African Afro"
                containerHeight="100%"
                containerWidth="100%"
                imageHeight="100%"
                imageWidth="100%"
                radius={2}
                rotateAmplitude={7}
                scaleOnHover={1.02}
                glare={0.25}
                glareColor="#12A6A8"
                shadow={0.35}
                gyroscope={false}
                showTooltip={false}
                flipOnClick={false}
              />
            </div>
            <p className="mt-4 flex items-center gap-3 font-condensed text-xs uppercase tracking-[0.28em] text-navy/60">
              <span aria-hidden className="h-px w-10 bg-teal" />
              The shop floor · Bolingbrook, IL
            </p>
          </div>
        </FadeContent>

        <div className="lg:col-span-5 lg:pl-6">
          <p className="font-condensed text-sm font-medium uppercase tracking-[0.34em] text-teal">
            <DecryptedText text="INSIDE AFRICAN AFRO" animateOn="view" speed={45} maxIterations={14} sequential revealDirection="start" />
          </p>
          <h2 id="about-title" aria-label="Your neighborhood. Your style. Your barbershop." className="mt-5 text-[clamp(2.4rem,6vw,5.2rem)] leading-[0.95]">
            <span aria-hidden className="block">
              <SplitText textAlign="left" text="YOUR NEIGHBORHOOD." tag="span" splitType="words" effect="rise" mask delay={60} duration={0.9} />
              <br />
              <span className="text-teal">
                <SplitText textAlign="left" text="YOUR STYLE." tag="span" splitType="words" effect="rise" mask delay={60} duration={0.9} />
              </span>
              <br />
              <SplitText textAlign="left" text="YOUR BARBERSHOP." tag="span" splitType="words" effect="rise" mask delay={60} duration={0.9} />
            </span>
          </h2>
          <FadeContent effect="focus" blur duration={1} delay={0.2}>
            <p className="mt-7 max-w-xl text-base leading-[1.75] text-charcoal/80 sm:text-[1.05rem]">
              Welcome to African Afro Barbershop in Bolingbrook, Illinois. We provide professional haircuts and grooming services for different styles and generations. From fresh fades and precise lineups to beard grooming and classic hot towel shaves, we're here to help you maintain your look.
            </p>
            <div className="mt-9">
              <Button href="#services" variant="light" cursorLabel="SERVICES">
                Discover our services
              </Button>
            </div>
          </FadeContent>
        </div>
      </div>
    </section>
  );
}
