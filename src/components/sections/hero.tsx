"use client"

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { AnimatedSection } from "../ui/animated-section";

export function HeroSection() {
  const heroImage = getPlaceholderImage("hero-1");

  return (
    <AnimatedSection as="div" id="home" className="relative h-[80dvh] min-h-[500px] md:h-screen">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
      <div className="relative z-10 flex h-full items-center justify-center text-center">
        <div className="container px-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl lg:text-7xl font-headline">
            Yaloo: Your AI Travel Companion
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-primary-foreground md:text-xl">
            Effortless travel planning powered by AI. Discover personalized
            itineraries, find hidden gems, and embark on unforgettable
            journeys.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="h-14 text-lg">
              <a href="#planner">Plan Your Dream Trip</a>
            </Button>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
