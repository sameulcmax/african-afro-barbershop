/**
 * Central image registry.
 *
 * ⚠️  REPLACE `barbershop-interior.webp` and `barbershop-exterior.webp` in
 * `src/assets/images/` with the ORIGINAL African Afro Barbershop photographs
 * (keep the same file names, any aspect ratio close to 3:2 works best).
 * The two files currently in those slots are neutral stand-ins only.
 */
import interior from "@/assets/images/barbershop-interior.webp";
import exterior from "@/assets/images/barbershop-exterior.webp";
import haircuts from "@/assets/images/service-haircuts.webp";
import fades from "@/assets/images/service-fades.webp";
import beard from "@/assets/images/service-beard.webp";
import lineups from "@/assets/images/service-lineups.webp";
import shaves from "@/assets/images/service-shaves.webp";
import kids from "@/assets/images/service-kids.webp";
import ctaHaircut from "@/assets/images/cta-haircut.webp";
import galleryBeard from "@/assets/images/gallery-beard2.webp";
import galleryEnv from "@/assets/images/gallery-env.webp";
import galleryFade from "@/assets/images/gallery-fade2.webp";
import galleryHaircut from "@/assets/images/gallery-haircut2.webp";
import galleryKids from "@/assets/images/gallery-kids2.webp";
import galleryLineup from "@/assets/images/gallery-lineup2.webp";

export const IMG = {
  interior: { src: interior, w: 1700, h: 1133 },
  exterior: { src: exterior, w: 1700, h: 1134 },
  haircuts: { src: haircuts, w: 1000, h: 1500 },
  fades: { src: fades, w: 1000, h: 1500 },
  beard: { src: beard, w: 1000, h: 750 },
  lineups: { src: lineups, w: 1000, h: 1500 },
  shaves: { src: shaves, w: 1000, h: 1500 },
  kids: { src: kids, w: 1000, h: 666 },
  cta: { src: ctaHaircut, w: 1500, h: 2250 },
  galleryBeard: { src: galleryBeard, w: 1000, h: 667 },
  galleryEnv: { src: galleryEnv, w: 1100, h: 733 },
  galleryFade: { src: galleryFade, w: 1000, h: 1400 },
  galleryHaircut: { src: galleryHaircut, w: 1000, h: 1778 },
  galleryKids: { src: galleryKids, w: 1000, h: 1500 },
  galleryLineup: { src: galleryLineup, w: 1000, h: 1333 },
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  cursor: string;
  position: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "haircuts",
    number: "01",
    title: "Haircuts",
    description: "Personalized haircuts designed to match your style and keep you looking fresh.",
    image: haircuts,
    alt: "Barber giving a modern haircut to a male client",
    cursor: "CUT",
    position: "50% 35%",
  },
  {
    id: "fades",
    number: "02",
    title: "Fade Haircuts",
    description: "Clean transitions, smooth blending, and precision fades.",
    image: fades,
    alt: "Close-up of a blended skin fade haircut with crisp detailing",
    cursor: "FADE",
    position: "50% 45%",
  },
  {
    id: "beard",
    number: "03",
    title: "Beard Trims",
    description: "Keep your beard clean, sharp, and perfectly shaped.",
    image: beard,
    alt: "Barber shaping a client's beard with scissors and comb",
    cursor: "SHAPE",
    position: "60% 50%",
  },
  {
    id: "lineups",
    number: "04",
    title: "Lineups",
    description: "Precision edges and clean outlines that complete your look.",
    image: lineups,
    alt: "Extreme close-up of a barber creating a sharp hairline with a clipper",
    cursor: "EDGE",
    position: "50% 50%",
  },
  {
    id: "shaves",
    number: "05",
    title: "Hot Towel Shaves",
    description: "Experience classic shaving and a smooth, refreshed finish.",
    image: shaves,
    alt: "Barber performing a traditional hot towel shave",
    cursor: "SHAVE",
    position: "50% 55%",
  },
  {
    id: "kids",
    number: "06",
    title: "Kids' Cuts",
    description: "Fresh and stylish haircuts for the younger generation.",
    image: kids,
    alt: "Barber giving a neat haircut to a young boy",
    cursor: "KIDS",
    position: "62% 50%",
  },
];
