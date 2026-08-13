import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroSection } from "@/components/HeroSection";
import { AmenitiesSection } from "@/components/AmenitiesSection";
import { RulesSection } from "@/components/RulesSection";
import { AboutSection } from "@/components/AboutSection";
import { SitesSection } from "@/components/SitesSection";
import { ContactSection } from "@/components/ContactSection";
import PinewoodTrailsMap from "@/components/PinewoodTrailsMap";
import { ScrollReveal } from "@/components/ScrollReveal";
import sunsetImg from "@/assets/park-sunset.png";
import heroVideo from "@/assets/hero-stars.mp4";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pinewood Trails RV Park — Magnolia, TX" },
      {
        name: "description",
        content:
          "Spacious RV sites, modern amenities, and the peace of the Eastern White Pines in Magnolia, Texas. Book your stay at Pinewood Trails RV Park.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.4; // Make the stars move much slower and more peacefully
    }
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* Global Starry Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 h-full w-full object-cover z-[-2]"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="fixed inset-0 bg-[#0A0A0B]/80 z-[-1]" />

      <SiteHeader />

      <div id="home">
        <HeroSection />
      </div>

      <div id="about">
        <AboutSection />
      </div>

      <div id="amenities">
        <AmenitiesSection />
      </div>

      <div id="rules">
        <RulesSection />
      </div>

      <div id="sites">
        <SitesSection />
      </div>

      <div id="map">
        <ScrollReveal animation="slide-up">
          <PinewoodTrailsMap />
        </ScrollReveal>
      </div>

      {/* Sunset cinematic band */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={sunsetImg}
          alt="Sunset over Pinewood Trails RV Park"
          className="absolute inset-0 h-full w-full object-cover object-center animate-[slow-zoom_12s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-black/40" />
        <ScrollReveal
          animation="slide-up"
          delay={200}
          className="relative flex h-full flex-col items-center justify-center text-center px-6"
        >
          <p className="font-script text-4xl md:text-6xl text-cream drop-shadow-lg">
            The peace of the Eastern White Pines.
          </p>
          <p className="mt-3 text-cream/90 text-base md:text-lg drop-shadow">Magnolia, Texas</p>
        </ScrollReveal>
      </section>

      <div id="contact">
        <ContactSection />
      </div>

      <SiteFooter />
    </div>
  );
}
