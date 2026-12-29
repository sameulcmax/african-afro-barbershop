import { lazy, Suspense } from "react";
import CustomCursor from "@/components/layout/CustomCursor";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MobileBottomBar from "@/components/layout/MobileBottomBar";
import About from "@/components/sections/About";
import BrandIntro from "@/components/sections/BrandIntro";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";

// Below-the-fold sections are code-split so the first paint stays light.
const Experience = lazy(() => import("@/components/sections/Experience"));
const WhyChooseUs = lazy(() => import("@/components/sections/WhyChooseUs"));
const Gallery = lazy(() => import("@/components/sections/Gallery"));
const Location = lazy(() => import("@/components/sections/Location"));
const Contact = lazy(() => import("@/components/sections/Contact"));
const FinalCTA = lazy(() => import("@/components/sections/FinalCTA"));

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <BrandIntro />
        <About />
        <Services />
        <Suspense fallback={<div className="min-h-screen bg-navy-deep" />}>
          <Experience />
          <WhyChooseUs />
          <Gallery />
          <Location />
          <Contact />
          <FinalCTA />
        </Suspense>
      </main>
      <Footer />
      <MobileBottomBar />
      <CustomCursor />
    </>
  );
}
