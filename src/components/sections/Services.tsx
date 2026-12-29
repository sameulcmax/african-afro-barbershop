import { ArrowUpRight } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent/AnimatedContent";
import FadeContent from "@/components/reactbits/FadeContent/FadeContent";
import SplitText from "@/components/reactbits/SplitText/SplitText";
import TiltedCard from "@/components/reactbits/TiltedCard/TiltedCard";
import Eyebrow from "@/components/ui/Eyebrow";
import { BUSINESS } from "@/data/business";
import { SERVICES, type ServiceItem } from "@/data/images";
import { cn } from "@/utils/cn";

function ServiceCard({ s, index }: { s: ServiceItem; index: number }) {
  return (
    <AnimatedContent distance={70} duration={1} delay={(index % 3) * 0.12} ease="power3.out" threshold={0.12} className="h-full">
      <article
        aria-labelledby={`svc-${s.id}`}
        data-cursor-label={s.cursor}
        className={cn("svc-card cursor-target relative h-[440px] sm:h-[470px] lg:h-[540px]", index % 3 === 1 && "lg:mt-16")}
      >
        <TiltedCard
          imageSrc={s.image}
          altText={s.alt}
          containerHeight="100%"
          containerWidth="100%"
          imageHeight="100%"
          imageWidth="100%"
          radius={2}
          rotateAmplitude={8}
          scaleOnHover={1.035}
          glare={0.3}
          glareColor="#12A6A8"
          shadow={0.6}
          gyroscope={false}
          showTooltip={false}
          flipOnClick={false}
          intro={false}
        >
          <div className="absolute inset-0 z-[2] flex flex-col justify-between bg-gradient-to-t from-navy-deep via-navy-deep/30 to-navy-deep/40 p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <span className="svc-num font-display text-5xl leading-none text-outline text-white/90 sm:text-6xl">{s.number}</span>
              <span aria-hidden className="size-3 rotate-45 bg-brand-red" />
            </div>
            <div>
              <h3 id={`svc-${s.id}`} className="svc-title text-[clamp(2rem,3.4vw,2.9rem)] leading-[0.95] text-white">
                {s.title}
              </h3>
              <span className="svc-bar mt-4 block h-[3px] w-full bg-brand-red" aria-hidden />
              <p className="svc-desc mt-4 max-w-[30ch] text-[0.95rem] leading-relaxed text-white/85">{s.description}</p>
              <a
                href={BUSINESS.phones[0].href}
                className="svc-more mt-4 inline-flex items-center gap-2 font-condensed text-xs font-medium uppercase tracking-[0.25em] text-teal-bright transition-colors hover:text-white"
              >
                Call to book <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>
        </TiltedCard>
      </article>
    </AnimatedContent>
  );
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative overflow-hidden bg-navy-deep py-20 text-white sm:py-28 lg:py-36">
      <div aria-hidden className="absolute -left-10 top-10 select-none font-display text-[30vw] leading-none text-outline text-white/[0.04] lg:text-[22vw]">
        06
      </div>
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow className="text-teal-bright">What we do</Eyebrow>
            <h2 id="services-title" aria-label="Our services" className="mt-6 text-[clamp(3rem,10vw,9rem)] leading-[0.9]">
              <span aria-hidden className="block">
                <SplitText textAlign="left" text="OUR" tag="span" splitType="chars" effect="rise" mask delay={40} duration={0.9} />
                <span className="ml-[0.2em] text-teal-bright">
                  <SplitText textAlign="left" text="SERVICES" tag="span" splitType="chars" effect="rise" mask delay={40} duration={0.9} />
                </span>
              </span>
            </h2>
          </div>
          <FadeContent duration={1} className="lg:col-span-4">
            <p className="max-w-md text-base leading-relaxed text-white/70 lg:ml-auto">
              Six core services, each done with precision and care — for every style, every age. Call the shop to ask about any service.
            </p>
          </FadeContent>
        </header>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
