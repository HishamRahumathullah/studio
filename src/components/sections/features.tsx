"use client";

import { useState } from "react";
import Image from "next/image";
import { getAITravelTips } from "@/app/actions";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

import { MapPin, X, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { AnimatedSection } from "../ui/animated-section";

const destinations = [
  { id: "colombo", name: "Colombo", top: "76%", left: "10%" },
  { id: "kandy", name: "Kandy", top: "67%", left: "46%" },
  { id: "galle", name: "Galle", top: "93%", left: "37%" },
  { id: "nuwara-eliya", name: "Nuwara Eliya", top: "72%", left: "56%" },
  { id: "sigiriya", name: "Sigiriya", top: "49%", left: "51%" },
  { id: "ella", name: "Ella", top: "75%", left: "67%" },
];

export function FeaturesSection() {
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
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
        <div className="relative aspect-[4/3] w-full max-w-3xl mx-auto rounded-lg shadow-2xl overflow-hidden">
          {mapImage && (
            <Image
              src={mapImage.imageUrl}
              alt={mapImage.description}
              data-ai-hint={mapImage.imageHint}
              fill
              className="object-contain"
            />
          )}
          <div className="absolute inset-0 bg-primary/10" />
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
    </AnimatedSection>
  );
}
