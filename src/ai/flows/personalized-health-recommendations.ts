// src/ai/flows/personalized-health-recommendations.ts
'use server';

/**
 * @fileOverview Provides personalized health recommendations (diet plans and exercise routines) based on user's BMI, age, gender, and activity level.
 *
 * - getPersonalizedRecommendations - A function that generates personalized health recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  bmi: z.number().describe('The user\u2019s Body Mass Index (BMI).'),
  age: z.number().describe('The user\u2019s age in years.'),
  gender: z.enum(['male', 'female']).describe('The user\u2019s gender.'),
  activityLevel: z
    .enum(['sedentary', 'lightlyActive', 'moderatelyActive', 'veryActive', 'extraActive'])
    .describe(
      'The user\u2019s activity level: sedentary, lightlyActive, moderatelyActive, veryActive, or extraActive.'
    ),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  dietPlan: z.string().describe('A personalized diet plan based on the user\u2019s data.'),
  exerciseRoutine: z
    .string()
    .describe('A personalized exercise routine based on the user\u2019s data.'),
});
export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const personalizedRecommendationsPrompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are a personal health and fitness advisor. Provide a personalized diet plan and exercise routine based on the following information:

BMI: {{{bmi}}}
Age: {{{age}}}
Gender: {{{gender}}}
Activity Level: {{{activityLevel}}}

Consider these factors when creating the recommendations:

*   BMI:
    *   Underweight (BMI < 18.5): Suggest a diet to gain healthy weight and strength training.
    *   Normal weight (18.5 <= BMI < 25): Provide a balanced diet and general fitness plan.
    *   Overweight (25 <= BMI < 30): Suggest a calorie-controlled diet and cardio exercises.
    *   Obese (BMI >= 30): Recommend a low-calorie diet, regular exercise, and consultation with a healthcare provider.
*   Age: Consider the user's age for appropriate exercise intensity and dietary needs.
*   Gender: Account for differences in metabolism and muscle mass between genders.
*   Activity Level: Adjust the recommendations based on the user's current activity level.

Output a detailed diet plan and an exercise routine. Do not include any introductory or concluding remarks.
`,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await personalizedRecommendationsPrompt(input);
    return output!;
  }
);
