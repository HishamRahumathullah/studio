import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gem, Sparkles, Wallet } from "lucide-react";
import { AnimatedSection } from "../ui/animated-section";
import { getPlaceholderImage } from "@/lib/placeholder-images";

const features = [
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "Personalized Itineraries",
    description: "Our AI crafts unique travel plans based on your interests, budget, and style, ensuring every trip is truly yours.",
    image: getPlaceholderImage("feature-personalized")!,
  },
  {
    icon: <Wallet className="h-8 w-8 text-primary" />,
    title: "Smart Budgeting",
    description: "From luxury getaways to budget-friendly adventures, our AI provides smart cost estimates and recommendations.",
    image: getPlaceholderImage("feature-budgeting")!,
  },
  {
    icon: <Gem className="h-8 w-8 text-primary" />,
    title: "Discover Hidden Gems",
    description: "Go beyond the tourist traps. Our AI uncovers local secrets and unique experiences for an authentic journey.",
    image: getPlaceholderImage("feature-gems")!,
  },
];

export function AboutSection() {
  return (
    <AnimatedSection id="about" className="container mx-auto px-6 py-20 md:py-32">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl font-headline">
          Why Travel with Yaloo?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          We believe travel should be effortless and extraordinary. Yaloo is more
          than a planner; it&apos;s your intelligent companion for every step of
          the journey.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {features.map((feature, index) => (
          <Card key={index} className="overflow-hidden text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader className="items-center">
              <div className="rounded-full bg-primary/10 p-4">
                {feature.icon}
              </div>
              <CardTitle className="mt-4 font-headline text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </AnimatedSection>
  );
}
