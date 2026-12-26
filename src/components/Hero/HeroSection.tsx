
import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { smoothScrollToSectionWithRetry } from "@/utils/smoothScroll";
import { forceDeferredRender } from "@/components/performance/DeferredComponent";
import HeroFeatures from "./HeroFeatures";
import heroRoute66Shield from '@/assets/hero-route66-shield.webp';

const HeroSection: React.FC = () => {
  const scrollToInteractiveMap = () => {
    forceDeferredRender();
    smoothScrollToSectionWithRetry('interactive-map');
  };

  return (
    <>
      <section className="relative w-full overflow-hidden" style={{ aspectRatio: 'var(--hero-ratio)', maxHeight: '85vh' }}>
        {/* Background video */}
        <video
          src="/videos/hero-video.mp4"
          poster="/images/hero-poster.jpg"
          preload="metadata"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

        {/* All content overlaid */}
        <div className="relative z-10 flex flex-col items-center justify-between h-full py-8 px-4">
          {/* Brand + tagline */}
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-playfair font-bold tracking-wide text-white drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)] mb-1">
              Ramble 66
            </h1>
            <p className="text-xl lg:text-2xl xl:text-3xl font-highway font-bold tracking-wide text-[#E8C27A] drop-shadow-[1px_1px_0_rgba(0,0,0,0.5)]">
              The Mother Road, Mile by Mile
            </p>
          </div>

          {/* CTA + countdown */}
          <div className="flex flex-col items-center gap-3">
            <Button 
              onClick={scrollToInteractiveMap} 
              size="lg" 
              className="font-bold py-3 px-8 text-lg rounded-full bg-route66-primary text-white hover:bg-route66-primary/90 hover:scale-105 transition-transform duration-300 group"
            >
              Start Exploring
              <ArrowRight className="ml-3 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <div className="inline-flex items-center bg-route66-primary border-2 border-white/20 rounded-sm px-3 sm:px-5 py-2 shadow-[2px_2px_0_rgba(0,0,0,0.2)] text-[13px] sm:text-base whitespace-nowrap">
              <span className="font-bold text-white">
                Route 66 turned 100 on November 11, 2026
              </span>
            </div>
          </div>
        </div>

        {/* Route 66 shield badge */}
        <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 z-20 hidden md:block">
          <img
            src={heroRoute66Shield}
            alt="Historic Oklahoma Route 66 sign"
            width={320}
            height={320}
            className="w-24 md:w-32 lg:w-36 h-auto drop-shadow-[2px_2px_6px_rgba(0,0,0,0.5)]"
            loading="lazy"
          />
        </div>
      </section>

      {/* Scroll-reveal feature cards */}
      <HeroFeatures />
    </>
  );
};

export default HeroSection;
