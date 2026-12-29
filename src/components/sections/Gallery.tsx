import { lazy, Suspense, useEffect, useRef, useState } from "react";
import FadeContent from "@/components/reactbits/FadeContent/FadeContent";
import type { MasonryItem } from "@/components/reactbits/Masonry/Masonry";
import SplitText from "@/components/reactbits/SplitText/SplitText";
import Eyebrow from "@/components/ui/Eyebrow";
import Lightbox from "@/components/ui/Lightbox";
import { IMG } from "@/data/images";
import { useFinePointer, useIsTabletUp, useReducedMotion } from "@/hooks/useMedia";

const Masonry = lazy(() => import("@/components/reactbits/Masonry/Masonry"));
const FlexCarousel = lazy(() => import("@/components/reactbits/FlexCarousel/FlexCarousel"));

interface G {
  id: string;
  img: (typeof IMG)[keyof typeof IMG];
  title: string;
  description: string;
  alt: string;
}

const GALLERY: G[] = [
  { id: "interior", img: IMG.interior, title: "The Shop", description: "Inside African Afro Barbershop", alt: "Interior of African Afro Barbershop with barber stations, mirrors and chairs" },
  { id: "haircut", img: IMG.galleryHaircut, title: "Haircuts", description: "Personalized cuts", alt: "Barber giving a haircut in a professional barbershop" },
  { id: "exterior", img: IMG.exterior, title: "The Storefront", description: "465 W Boughton Rd", alt: "African Afro Barbershop storefront on W Boughton Rd" },
  { id: "fade", img: IMG.galleryFade, title: "Fade Details", description: "Clean transitions", alt: "Close-up of a blended fade haircut" },
  { id: "beard", img: IMG.galleryBeard, title: "Beard Grooming", description: "Shaped and sharp", alt: "Barber trimming a client's beard" },
  { id: "environment", img: IMG.galleryEnv, title: "The Environment", description: "Classic barbershop atmosphere", alt: "Professional barbershop environment with barber chairs and mirrors" },
  { id: "lineup", img: IMG.galleryLineup, title: "Lineups", description: "Precision edges", alt: "Barber creating a crisp lineup with a clipper" },
  { id: "kids", img: IMG.galleryKids, title: "Kids' Cuts", description: "Fresh for the next generation", alt: "Barber giving a young boy a haircut" },
  { id: "shave", img: IMG.shaves, title: "Hot Towel Shaves", description: "Classic finish", alt: "Hot towel shave with a straight razor" },
];

const MASONRY_ITEMS: MasonryItem[] = GALLERY.map((g) => ({
  id: g.id,
  img: g.img.src,
  width: g.img.w,
  height: g.img.h,
  title: g.title,
  description: g.description,
  alt: g.alt,
}));

const CAROUSEL_ITEMS = GALLERY.map((g) => ({ src: g.img.src, alt: g.alt, title: g.title, subtitle: g.description }));

/** Mount children only once the element approaches the viewport. */
function useNearViewport<T extends HTMLElement>(margin = "300px") {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, near] as const;
}

export default function Gallery() {
  const tablet = useIsTabletUp();
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const [gridRef, gridNear] = useNearViewport<HTMLDivElement>();
  const [carRef, carNear] = useNearViewport<HTMLDivElement>("200px");
  const masonryWrap = useRef<HTMLDivElement>(null);

  // Give every Masonry tile a contextual "VIEW" label for the custom cursor.
  useEffect(() => {
    const root = masonryWrap.current;
    if (!root) return;
    const label = () =>
      root.querySelectorAll<HTMLElement>("[data-card]:not([data-cursor-label])").forEach((el) => el.setAttribute("data-cursor-label", "VIEW"));
    label();
    const mo = new MutationObserver(label);
    mo.observe(root, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [gridNear]);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative overflow-hidden bg-offwhite py-20 text-navy sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow className="text-teal">Gallery</Eyebrow>
            <h2 id="gallery-title" aria-label="The look book" className="mt-6 text-[clamp(3rem,10vw,9rem)] leading-[0.9]">
              <span aria-hidden className="block">
                <SplitText textAlign="left" text="THE" tag="span" splitType="chars" effect="rise" mask delay={40} />
                <span className="ml-[0.2em] text-teal">
                  <SplitText textAlign="left" text="LOOK BOOK" tag="span" splitType="chars" effect="rise" mask delay={40} />
                </span>
              </span>
            </h2>
          </div>
          <FadeContent className="lg:col-span-4">
            <p className="max-w-md text-sm leading-relaxed text-charcoal/70 lg:ml-auto">
              Tap or click any image to view it full screen. Photos of the shop and storefront show our space; service photography is illustrative of each style.
            </p>
          </FadeContent>
        </header>

        <div ref={(el) => { gridRef.current = el; masonryWrap.current = el; }} className="mt-12 min-h-[420px] lg:mt-16">
          {gridNear && (
            <Suspense fallback={<div className="h-[420px]" />}>
              <Masonry
                items={MASONRY_ITEMS}
                columns="auto"
                columnWidth={tablet ? 300 : 150}
                gap={tablet ? 16 : 10}
                radius={2}
                animateFrom="bottom"
                stagger={0.06}
                blurToFocus={!reduce}
                revealOnScroll={!reduce}
                hoverEffect={fine ? "zoom" : "none"}
                focusOnHover={fine}
                captions={fine ? "hover" : "none"}
                parallax={0}
                lightbox
                draggable={false}
              />
            </Suspense>
          )}
        </div>
      </div>

      {/* Draggable carousel — WebGL on tablet/desktop, native scroll-snap strip on phones */}
      <div className="mx-auto mt-20 max-w-[1500px] px-5 sm:px-8 lg:mt-28 lg:px-14">
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-navy/15 pb-4">
          <h3 className="text-[clamp(1.8rem,4vw,3rem)] leading-none">Drag to explore</h3>
          <span className="font-condensed text-xs uppercase tracking-[0.3em] text-navy/50">{String(GALLERY.length).padStart(2, "0")} frames</span>
        </div>
      </div>

      {tablet && !reduce ? (
        <div ref={carRef} className="cursor-target mx-auto h-[420px] max-w-[1700px] lg:h-[560px]" data-cursor-label="DRAG">
          {carNear && (
            <Suspense fallback={null}>
              <FlexCarousel
                items={CAROUSEL_ITEMS}
                preset="arch"
                intro="rise"
                cardHeight={0.62}
                gap={26}
                radius={2}
                fit="portrait"
                captions
                focusOnClick
                captureWheel={false}
                autoplay={false}
              />
            </Suspense>
          )}
        </div>
      ) : (
        <ul
          aria-label="Gallery carousel"
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {GALLERY.map((g, i) => (
            <li key={g.id} className="w-[72vw] max-w-[360px] shrink-0 snap-center">
              <button type="button" onClick={() => setLbIndex(i)} className="relative block aspect-[4/5] w-full overflow-hidden bg-navy" aria-label={`View ${g.title}`}>
                <img src={g.img.src} alt={g.alt} loading="lazy" decoding="async" width={g.img.w} height={g.img.h} className="size-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-4 text-left font-condensed text-sm uppercase tracking-[0.2em] text-white">
                  {g.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox
        images={GALLERY.map((g) => ({ src: g.img.src, alt: g.alt, caption: `${g.title} — ${g.description}` }))}
        index={lbIndex}
        onChange={setLbIndex}
      />
    </section>
  );
}
