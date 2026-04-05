import { lazy, Suspense } from "react";

import Features from "../components/Features";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Navbar from "../components/Navbar";
import { SectionFallback } from "../components/PageFallback";
import { useLenis } from "../hooks/useLenis";

const DemoPreview = lazy(() => import("../components/DemoPreview"));
const AnalyticsPreview = lazy(() => import("../components/AnalyticsPreview"));
const Testimonials = lazy(() => import("../components/Testimonials"));
const CTA = lazy(() => import("../components/CTA"));
const Footer = lazy(() => import("../components/Footer"));

export default function Home() {
  useLenis(true);

  return (
    <div className="relative overflow-x-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-[960px] bg-[radial-gradient(circle_at_top,_rgba(25,167,255,0.18),_transparent_46%)]" />
      <Navbar />

      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Suspense fallback={<SectionFallback cards={2} />}>
          <DemoPreview />
          <AnalyticsPreview />
          <Testimonials />
          <CTA />
        </Suspense>
      </main>

      <Suspense fallback={<SectionFallback cards={1} />}>
        <Footer />
      </Suspense>
    </div>
  );
}
