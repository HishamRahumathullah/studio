"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getPersonalizedRecommendations } from "@/app/actions";
import type { TravelRecommendationsOutput } from "@/ai/flows/personalized-travel-recommendations";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Plane, Users, Tent, Landmark, Utensils, Mountain, Palmtree, Briefcase, Backpack, Heart } from "lucide-react";
import { AnimatedSection } from "../ui/animated-section";

const formSchema = z.object({
  travelStyle: z.string().min(1, "Please select a travel style."),
  budget: z.string().min(1, "Please select a budget."),
  interests: z.string().min(3, "Please enter at least one interest."),
  duration: z.string().min(1, "Please select a trip duration."),
  locationPreferences: z.string().optional(),
  season: z.string().min(1, "Please select a season."),
});

type FormData = z.infer<typeof formSchema>;

export function AiPlannerSection() {
  const [recommendations, setRecommendations] = useState<TravelRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      travelStyle: "",
      budget: "",
      interests: "",
      duration: "",
      locationPreferences: "",
      season: "",
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setRecommendations(null);
    const result = await getPersonalizedRecommendations(values);
    setIsLoading(false);

    if (result.success && result.data) {
      setRecommendations(result.data);
    } else {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: result.error,
      });
    }
  }

  return (
    <AnimatedSection id="planner" className="bg-card">
      <div className="container mx-auto px-6 py-20 md:py-32">
        <div className="grid gap-16 lg:grid-cols-2">
          <div className="lg:pr-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl font-headline">
              Craft Your Perfect Getaway
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Tell us your travel dreams, and our AI will build a personalized adventure just for you. From destinations to day-by-day plans, your perfect trip starts here.
            </p>
            <Card className="mt-8">
              <CardContent className="p-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <FormField control={form.control} name="travelStyle" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Travel Style</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="e.g., Adventure, Luxury..." /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="adventure"><Backpack className="inline-block mr-2 h-4 w-4" />Adventure</SelectItem>
                              <SelectItem value="luxury"><Briefcase className="inline-block mr-2 h-4 w-4" />Luxury</SelectItem>
                              <SelectItem value="budget"><Users className="inline-block mr-2 h-4 w-4" />Budget</SelectItem>
                              <SelectItem value="family"><Heart className="inline-block mr-2 h-4 w-4" />Family</SelectItem>
                              <SelectItem value="romantic"><Users className="inline-block mr-2 h-4 w-4" />Romantic</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="budget" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Budget</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="e.g., Low, Medium..." /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                    <FormField control={form.control} name="interests" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Interests</FormLabel>
                        <FormControl><Input placeholder="e.g., History, Food, Nature" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                       <FormField control={form.control} name="duration" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Trip Duration</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="e.g., Weekend, 1 Week..." /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="weekend">Weekend</SelectItem>
                              <SelectItem value="1 week">1 Week</SelectItem>
                              <SelectItem value="2 weeks">2 Weeks</SelectItem>
                              <SelectItem value="long term">Longer</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="season" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Season</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="e.g., Summer, Winter..." /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="spring">Spring</SelectItem>
                              <SelectItem value="summer">Summer</SelectItem>
                              <SelectItem value="autumn">Autumn</SelectItem>
                              <SelectItem value="winter">Winter</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                    <FormField control={form.control} name="locationPreferences" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location Preferences (Optional)</FormLabel>
                        <FormControl><Input placeholder="e.g., Europe, beaches, not a big city" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg" disabled={isLoading}>
                      <Sparkles className="mr-2 h-5 w-5" />
                      {isLoading ? "Generating Your Trip..." : "Generate My Trip"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div className="flex items-center justify-center">
            {isLoading && <RecommendationSkeleton />}
            {recommendations && (
              <Card className="w-full animate-in fade-in-50 duration-500">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Your AI-Generated Adventure!</CardTitle>
                  <CardDescription>Based on your preferences, here is a suggested trip.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg">Recommended Destinations</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {recommendations.destinations.map((dest, i) => (
                        <div key={i} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">{dest}</div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Suggested Itinerary</h3>
                    <p className="mt-2 text-muted-foreground whitespace-pre-line">{recommendations.itinerary}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Travel Tips</h3>
                    <p className="mt-2 text-muted-foreground whitespace-pre-line">{recommendations.tips}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Budget Estimate</h3>
                    <p className="mt-2 text-lg font-bold text-accent">{recommendations.budgetEstimate}</p>
                  </div>
                </CardContent>
              </Card>
            )}
            {!isLoading && !recommendations && (
              <div className="text-center">
                  <Plane className="mx-auto h-16 w-16 text-muted" />
                  <p className="mt-4 text-muted-foreground">Your personalized travel plan will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

function RecommendationSkeleton() {
  return (
    <div className="w-full space-y-6 rounded-lg border p-6">
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-5 w-1/2" />
      <div className="space-y-4 pt-4">
        <Skeleton className="h-6 w-1/3" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-20 rounded-full" />
        </div>
      </div>
      <div className="space-y-2 pt-4">
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
      <div className="space-y-2 pt-4">
        <Skeleton className="h-6 w-1/4" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </div>
  );
}
