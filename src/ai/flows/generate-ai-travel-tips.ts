'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating AI travel tips for a given destination.
 *
 * It exports:
 * - `generateAITravelTips`: An asynchronous function that takes a destination name as input and returns AI-generated travel tips.
 * - `GenerateAITravelTipsInput`: The input type for the `generateAITravelTips` function.
 * - `GenerateAITravelTipsOutput`: The output type for the `generateAITravelTips` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAITravelTipsInputSchema = z.object({
  destination: z.string().describe('The name of the destination for which to generate travel tips.'),
});
export type GenerateAITravelTipsInput = z.infer<typeof GenerateAITravelTipsInputSchema>;

const GenerateAITravelTipsOutputSchema = z.object({
  travelTips: z.string().describe('AI-generated travel tips for the specified destination.'),
});
export type GenerateAITravelTipsOutput = z.infer<typeof GenerateAITravelTipsOutputSchema>;

export async function generateAITravelTips(input: GenerateAITravelTipsInput): Promise<GenerateAITravelTipsOutput> {
  return generateAITravelTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAITravelTipsPrompt',
  input: {schema: GenerateAITravelTipsInputSchema},
  output: {schema: GenerateAITravelTipsOutputSchema},
  prompt: `You are an AI travel assistant. Generate helpful and relevant travel tips for the following destination: {{{destination}}}. Focus on key things to see and do. Limit the response to 200 words.
`,
});

const generateAITravelTipsFlow = ai.defineFlow(
  {
    name: 'generateAITravelTipsFlow',
    inputSchema: GenerateAITravelTipsInputSchema,
    outputSchema: GenerateAITravelTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
