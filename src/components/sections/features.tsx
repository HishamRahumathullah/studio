
"use client";

import { useState } from "react";
import Image from "next/image";
import { getAITravelTips } from "@/app/actions";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";

import { MapPin, X, Loader2, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { AnimatedSection } from "../ui/animated-section";
import { Button } from "@/components/ui/button";

const destinations = [
    { id: "colombo", name: "Colombo", top: "85%", left: "15%" },
    { id: "kandy", name: "Kandy", top: "50%", left: "45%" },
    { id: "galle", name: "Galle", top: "93%", left: "28%" },
    { id: "nuwara-eliya", name: "Nuwara Eliya", top: "62%", left: "58%" },
    { id: "sigiriya", name: "Sigiriya", top: "35%", left: "55%" },
    { id: "ella", name: "Ella", top: "68%", left: "70%" },
  ];

export function FeaturesSection() {
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [isMapModalOpen, setMapModalOpen] = useState(false);
  const [travelTips, setTravelTips] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const mapImage = getPlaceholderImage("sri-lanka-map");

  const handlePinClick = async (destinationName: string) => {
    setSelectedDestination(destinationName);
    setIsLoading(true);
    setTravelTips(null);

    const result = await getAITravelTips(destinationName);
    setIsLoading(false);

    if (result.success && result.data) {
      setTravelTips(result.data.travelTips);
    } else {
      toast({
        variant: "destructive",
        title: "Failed to get travel tips.",
        description: result.error,
      });
      setSelectedDestination(null);
    }
  };

  return (
    <AnimatedSection id="features" className="py-20 md:py-32">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl font-headline">
          Explore Sri Lanka with AI
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Click on a destination to get instant, AI-powered travel tips and insights.
          Your next adventure is just a tap away.
        </p>
      </div>

      <div className="container mx-auto mt-16 px-6">
        <div className="relative aspect-[4/3] w-full max-w-7xl mx-auto rounded-lg shadow-2xl overflow-hidden">
          {mapImage && (
            <button onClick={() => setMapModalOpen(true)} className="w-full h-full">
                <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                data-ai-hint={mapImage.imageHint}
                fill
                className="object-cover"
                />
            </button>
          )}
          <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
          <TooltipProvider>
            {destinations.map((dest) => (
              <Tooltip key={dest.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => handlePinClick(dest.name)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 transform transition-transform hover:scale-125 focus:outline-none"
                    style={{ top: dest.top, left: dest.left }}
                    aria-label={`Get tips for ${dest.name}`}
                  >
                    <MapPin className="h-8 w-8 text-accent drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] animate-in fade-in-0 zoom-in-50 duration-500" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{dest.name}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
           <Button
            asChild
            variant="secondary"
            className="absolute bottom-4 right-4"
            aria-label="View larger map"
          >
            <a href="https://www.google.com/maps/place/Sri+Lanka/@7.857685,80.70625,7z/data=!3m1!4b1!4m6!3m5!1s0x3ae2593cf65a1e9d:0xe13da4b400e2d38c!8m2!3d7.873054!4d80.771797!16zL20vMDZtXzU?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">
              <Search className="mr-2 h-4 w-4" />
              View Map
            </a>
          </Button>
        </div>
      </div>

      <Dialog open={!!selectedDestination} onOpenChange={(isOpen) => !isOpen && setSelectedDestination(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">
              AI Travel Tips for {selectedDestination}
            </DialogTitle>
            <DialogDescription>
              Here are some quick insights for your trip.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {isLoading && (
              <div className="flex items-center justify-center h-32">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {travelTips && <p className="text-sm text-muted-foreground whitespace-pre-line">{travelTips}</p>}
          </div>
        </DialogContent>
      </Dialog>
      
      <Dialog open={isMapModalOpen} onOpenChange={setMapModalOpen}>
        <DialogContent className="max-w-7xl h-[90vh]">
          <DialogHeader>
            <DialogTitle className="sr-only">Sri Lanka Map</DialogTitle>
            <DialogDescription className="sr-only">A larger view of the Sri Lanka map.</DialogDescription>
          </DialogHeader>
          {mapImage && (
            <Image
              src={mapImage.imageUrl}
              alt={mapImage.description}
              fill
              className="object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </AnimatedSection>
  );
}
