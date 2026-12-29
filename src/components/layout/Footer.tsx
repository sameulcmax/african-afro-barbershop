import { ArrowUp } from "lucide-react";
import { BUSINESS, FOOTER_LINKS, SERVICE_NAMES } from "@/data/business";
import Logo from "./Logo";

const colTitle = "mb-5 font-condensed text-xs font-medium uppercase tracking-[0.3em] text-teal-bright";
const link = "cursor-target inline-block py-1 text-[0.95rem] text-white/70 transition-colors hover:text-white";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div aria-hidden className="pattern-kente h-[6px] w-full" />
      <div className="mx-auto max-w-[1400px] px-5 pb-28 pt-16 sm:px-8 md:pb-10 lg:px-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs font-display text-2xl uppercase leading-[1.05] tracking-wide text-white">
              Fresh cuts.
              <br />
              Clean lines.
              <br />
              <span className="text-teal-bright">Confident style.</span>
            </p>
            <p className="sr-only">{BUSINESS.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className={colTitle}>Navigation</h2>
            <ul>
              {FOOTER_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={colTitle}>Services</h2>
            <ul>
              {SERVICE_NAMES.map((s) => (
                <li key={s}>
                  <a href="#services" className={link}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <address className="not-italic">
            <h2 className={colTitle}>Contact</h2>
            <p className="text-white/80">
              {BUSINESS.street}
              <br />
              {BUSINESS.cityLine}
            </p>
            <ul className="mt-4">
              {BUSINESS.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="cursor-target inline-block py-1 font-display text-2xl tracking-wide text-white transition-colors hover:text-teal-bright">
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={BUSINESS.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-target mt-4 inline-block border-b border-brand-red pb-0.5 font-condensed text-sm uppercase tracking-[0.2em] text-white transition-colors hover:border-teal-bright hover:text-teal-bright"
            >
              Get Directions ↗
            </a>
          </address>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-white/50">
            © {year} African Afro Barbershop. {BUSINESS.street}, {BUSINESS.cityLine}, {BUSINESS.country}.
          </p>
          <a
            href="#home"
            className="cursor-target group inline-flex items-center gap-3 font-condensed text-sm uppercase tracking-[0.25em] text-white"
            aria-label="Back to top"
          >
            Back to top
            <span className="grid size-11 place-items-center border border-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-teal-bright group-hover:bg-teal-bright group-hover:text-navy-deep">
              <ArrowUp className="size-5" aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
