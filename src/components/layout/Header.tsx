import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent/AnimatedContent";
import CardNav, { type CardNavItem } from "@/components/reactbits/CardNav/CardNav";
import { BUSINESS, NAV_LINKS } from "@/data/business";
import { useIsDesktop } from "@/hooks/useMedia";
import { cn } from "@/utils/cn";
import Logo from "./Logo";

const SECTION_IDS = ["home", "about", "services", "gallery", "location", "contact"];

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "location" ? "gallery" : e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [threshold]);
  return scrolled;
}

/* ---------------------------------- Desktop --------------------------------- */

function DesktopHeader({ scrolled, active }: { scrolled: boolean; active: string }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState({ x: 0, w: 0, ready: false });

  useLayoutEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelector<HTMLElement>(`[data-nav="${active}"]`);
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth, ready: true });
      else setPill((p) => ({ ...p, ready: false }));
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  return (
    <AnimatedContent trigger="mount" distance={60} reverse duration={0.9} ease="power3.out" delay={0.1}>
      <div
        className={cn(
          "relative mx-auto flex items-center justify-between gap-6 px-8 transition-[height,background-color,box-shadow] duration-500 ease-out-expo xl:px-14",
          scrolled
            ? "h-[64px] bg-navy-deep/95 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md"
            : "h-[88px] bg-white shadow-[0_1px_0_rgba(16,43,58,0.08)]",
        )}
      >
        <a href="#home" aria-label="African Afro Barbershop — home" className="cursor-target shrink-0" data-cursor-label="HOME">
          <Logo tone={scrolled ? "light" : "dark"} compact={scrolled} />
        </a>

        <nav aria-label="Primary" className="absolute left-1/2 -translate-x-1/2">
          <ul ref={listRef} className="relative flex items-center">
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-0 h-[3px] bg-teal-bright transition-[transform,width,opacity] duration-500 ease-out-expo"
              style={{ width: pill.w, transform: `translateX(${pill.x}px)`, opacity: pill.ready ? 1 : 0 }}
            />
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={l.href}
                  data-nav={l.id}
                  aria-current={active === l.id ? "true" : undefined}
                  className={cn(
                    "group relative block px-5 py-6 font-condensed text-[0.92rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300",
                    scrolled ? "py-5 text-white/80 hover:text-white" : "text-navy hover:text-teal",
                    active === l.id && (scrolled ? "text-white" : "text-navy-deep"),
                  )}
                >
                  {l.label}
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-3 size-1.5 -translate-x-1/2 rotate-45 bg-brand-red opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={BUSINESS.phones[0].href}
          data-cursor-label="CALL"
          className="cursor-target group relative inline-flex shrink-0 items-center gap-2.5 overflow-hidden bg-brand-red px-5 py-3 font-condensed text-[0.9rem] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-teal [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]"
        >
          <Phone className="size-4" aria-hidden />
          Call Now
        </a>
      </div>
    </AnimatedContent>
  );
}

/* ----------------------------------- Mobile ---------------------------------- */

const MOBILE_ITEMS: CardNavItem[] = [
  {
    label: "Explore",
    description: "Cuts, style & story",
    bgColor: "#12A6A8",
    textColor: "#091C29",
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Gallery", href: "#gallery" },
    ],
  },
  {
    label: "Visit",
    description: "465 W Boughton Rd",
    bgColor: "#087F91",
    textColor: "#FFFFFF",
    links: [
      { label: "Location", href: "#location" },
      { label: "Contact", href: "#contact" },
      { label: "Get Directions", href: BUSINESS.directions },
    ],
  },
  {
    label: "Call",
    description: "Tap to call the shop",
    bgColor: "#D72D45",
    textColor: "#FFFFFF",
    links: BUSINESS.phones.map((p) => ({ label: p.display, href: p.href })),
  },
];

function MobileHeader() {
  return (
    <AnimatedContent trigger="mount" distance={40} reverse duration={0.8} ease="power3.out">
      <div className="px-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
        <CardNav
          logo={<Logo compact />}
          logoAlt="African Afro Barbershop — home"
          logoHref="#home"
          items={MOBILE_ITEMS}
          cta={{ label: "Call Now", href: BUSINESS.phones[0].href }}
          theme="dark"
          surface="solid"
          cardEffect="rise"
          cardHeight={118}
          maxWidth={760}
          accentColor="#D72D45"
          menuLabel
          ariaLabel="Primary"
          style={
            {
              "--cn-panel": "rgba(9,28,41,0.96)",
              "--cn-solid": "#091C29",
              "--cn-radius": "4px",
              "--cn-bar": "58px",
              "--cn-logo": "34px",
              "--cn-edge": "rgba(18,166,168,0.35)",
              "--cn-tile": "#102B3A",
            } as React.CSSProperties
          }
        />
      </div>
    </AnimatedContent>
  );
}

/* ----------------------------------- Shell ----------------------------------- */

export default function Header() {
  const scrolled = useScrolled();
  const active = useActiveSection();
  const desktop = useIsDesktop();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="absolute left-3 top-3 z-[60] -translate-y-24 bg-teal px-4 py-2 font-condensed text-sm uppercase tracking-widest text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      {desktop ? <DesktopHeader scrolled={scrolled} active={active} /> : <MobileHeader />}
    </header>
  );
}
