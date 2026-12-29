import { MapPin, Phone } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText/BlurText";
import FadeContent from "@/components/reactbits/FadeContent/FadeContent";
import TiltedCard from "@/components/reactbits/TiltedCard/TiltedCard";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import { BUSINESS } from "@/data/business";
import { IMG } from "@/data/images";

export default function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className="relative overflow-hidden bg-white py-20 text-navy sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <Eyebrow className="text-teal">Visit the shop · Bolingbrook, IL</Eyebrow>
        <h2 id="location-title" aria-label="Find us. Get fresh." className="mt-6 text-[clamp(3.2rem,11vw,10rem)] leading-[0.88]">
          <span aria-hidden className="block">
            <BlurText text="FIND US." animateBy="letters" delay={45} direction="top" className="block" />
            <span className="block text-teal">
              <BlurText text="GET FRESH." animateBy="letters" delay={45} direction="top" className="block" />
            </span>
          </span>
        </h2>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <FadeContent className="lg:col-span-5">
            <address className="not-italic">
              <p className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] uppercase leading-[1.05] text-navy-deep">African Afro Barbershop</p>
              <p className="mt-5 flex gap-3 text-lg leading-snug text-charcoal">
                <MapPin className="mt-1 size-5 shrink-0 text-brand-red" aria-hidden />
                <span>
                  {BUSINESS.street}
                  <br />
                  {BUSINESS.cityLine}
                  <br />
                  {BUSINESS.country}
                </span>
              </p>
              <ul className="mt-6 space-y-3">
                {BUSINESS.phones.map((p, i) => (
                  <li key={p.href}>
                    <a
                      href={p.href}
                      data-cursor-label="CALL"
                      className="cursor-target group flex items-center gap-4 border border-navy/15 px-4 py-3 transition-colors hover:border-teal hover:bg-teal/5"
                    >
                      <span className="grid size-10 place-items-center bg-navy text-white transition-colors group-hover:bg-teal">
                        <Phone className="size-4" aria-hidden />
                      </span>
                      <span>
                        <span className="block font-condensed text-[0.65rem] uppercase tracking-[0.3em] text-navy/50">{i === 0 ? "Primary" : "Secondary"}</span>
                        <span className="block font-display text-2xl tracking-wide text-navy-deep">{p.display}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={BUSINESS.directions} target="_blank" rel="noopener noreferrer" variant="teal" cursorLabel="GO">
                  Get Directions
                </Button>
                <Button href={BUSINESS.phones[0].href} variant="red" icon="phone" cursorLabel="CALL">
                  Call Now
                </Button>
              </div>
            </address>
          </FadeContent>

          {/* Original storefront photograph */}
          <FadeContent effect="develop" duration={1.2} className="lg:col-span-7">
            <div className="relative">
              <span aria-hidden className="absolute -right-2 -top-2 z-10 size-8 bg-brand-red" />
              <div className="relative aspect-[3/2] w-full">
                <TiltedCard
                  imageSrc={IMG.exterior.src}
                  altText="African Afro Barbershop storefront with sign on W Boughton Rd, Bolingbrook"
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
              <p className="mt-4 font-condensed text-xs uppercase tracking-[0.28em] text-navy/60">Look for the sign · 465 W Boughton Rd</p>
            </div>
          </FadeContent>
        </div>

        <FadeContent className="mt-12 lg:mt-16" duration={1}>
          <div className="relative border-t-4 border-teal">
            <iframe
              title="Map showing African Afro Barbershop at 465 W Boughton Rd, Bolingbrook, IL 60440"
              src={BUSINESS.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-[340px] w-full border-0 [filter:saturate(0.85)_contrast(1.03)] sm:h-[420px]"
            />
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
