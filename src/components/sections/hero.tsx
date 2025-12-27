"use client"

import React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { AnimatedSection } from "../ui/animated-section";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export function HeroSection() {
  const heroImages = [
    getPlaceholderImage("hero-1"),
    getPlaceholderImage("hero-2"),
    getPlaceholderImage("hero-3"),
    getPlaceholderImage("hero-4"),
    getPlaceholderImage("hero-5"),
  ].filter(Boolean);

  const plugin = React.useRef(
    Autoplay({ delay: 10000, stopOnInteraction: true })
  );

  return (
    <AnimatedSection as="div" id="home" className="relative h-[80dvh] min-h-[500px] md:h-screen">
      <Carousel
        plugins={[plugin.current]}
        className="w-full h-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {heroImages.map((image, index) => (
            image && (
            <CarouselItem key={index}>
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </CarouselItem>
            )
          ))}
        </CarouselContent>
      </Carousel>

      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
      <div className="relative z-10 flex h-full items-center justify-center text-center">
        <div className="container px-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl lg:text-7xl font-headline">
            Yaloo: Your AI Travel Companion
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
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
