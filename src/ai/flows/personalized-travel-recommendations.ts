'use server';

/**
 * @fileOverview A flow that generates personalized travel recommendations based on user preferences.
 *
 * - generateTravelRecommendations - A function that generates travel recommendations.
 * - TravelPreferencesInput - The input type for the generateTravelRecommendations function.
 * - TravelRecommendationsOutput - The return type for the generateTravelRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TravelPreferencesInputSchema = z.object({
  travelStyle: z
    .string()
    .describe(
      'The preferred travel style, e.g., adventure, luxury, budget, family, etc.'
    ),
  budget: z.string().describe('The budget for the trip, e.g., low, medium, high.'),
  interests: z
    .string()
    .describe(
      'The interests of the traveler, e.g., history, nature, food, art, etc.'
    ),
  duration: z
    .string()
    .describe('The desired duration of the trip, e.g., short, medium, long.'),
  locationPreferences: z
    .string()
    .describe(
      'Any location preferences or constraints, e.g., must be in Europe, cannot be in a city.'
    ),
  season: z.string().describe('The season for the trip, e.g., spring, summer, fall, winter.'),
});

export type TravelPreferencesInput = z.infer<typeof TravelPreferencesInputSchema>;

const TravelRecommendationsOutputSchema = z.object({
  destinations: z
    .array(z.string())
    .describe('A list of recommended travel destinations.'),
  itinerary: z
    .string()
    .describe('A suggested itinerary for the trip, incorporating user preferences.'),
  tips: z
    .string()
    .describe('Useful travel tips related to the recommended destinations.'),
  budgetEstimate: z
    .string()
    .describe('A rough estimate of the trip cost based on user budget.'),
});

export type TravelRecommendationsOutput = z.infer<typeof TravelRecommendationsOutputSchema>;

export async function generateTravelRecommendations(
  input: TravelPreferencesInput
): Promise<TravelRecommendationsOutput> {
  return personalizedTravelRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedTravelRecommendationsPrompt',
  input: {schema: TravelPreferencesInputSchema},
  output: {schema: TravelRecommendationsOutputSchema},
  prompt: `You are an AI travel expert. You generate personalized travel recommendations based on user preferences.

  Consider the following preferences when generating recommendations:

  Travel Style: {{{travelStyle}}}
  Budget: {{{budget}}}
  Interests: {{{interests}}}
  Duration: {{{duration}}}
  Location Preferences: {{{locationPreferences}}}
  Season: {{{season}}}

  Generate a list of destinations, a sample itinerary, useful travel tips and a rough budget estimate.
  `,
});

const personalizedTravelRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedTravelRecommendationsFlow',
    inputSchema: TravelPreferencesInputSchema,
    outputSchema: TravelRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
