"use server";

import { getPersonalizedRecommendations } from "@/ai/flows/personalized-health-recommendations";
import type { PersonalizedRecommendationsInput } from "@/ai/flows/personalized-health-recommendations";

export async function generateHealthRecs(input: PersonalizedRecommendationsInput) {
    try {
        const result = await getPersonalizedRecommendations(input);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to generate recommendations. Please try again later." };
    }
}
