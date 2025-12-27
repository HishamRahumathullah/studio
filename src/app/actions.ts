"use server";

import { generateAITravelTips } from "@/ai/flows/generate-ai-travel-tips";
import { generateTravelRecommendations, type TravelPreferencesInput } from "@/ai/flows/personalized-travel-recommendations";

export async function getAITravelTips(destination: string) {
  try {
    const result = await generateAITravelTips({ destination });
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate AI travel tips." };
  }
}

export async function getPersonalizedRecommendations(input: TravelPreferencesInput) {
    try {
        const result = await generateTravelRecommendations(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to generate recommendations." };
    }
}
