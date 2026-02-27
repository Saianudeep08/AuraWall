'use server';
/**
 * @fileOverview This file implements a Genkit flow for admins to enhance wallpaper descriptions using AI.
 *
 * - enhanceWallpaperDescription - A function that generates an evocative, aesthetic description based on a title and concept.
 * - EnhanceDescriptionInput - The input type for the function.
 * - EnhanceDescriptionOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const EnhanceDescriptionInputSchema = z.object({
  title: z.string().describe('The title of the wallpaper.'),
  concept: z.string().describe('A brief idea or theme for the wallpaper.'),
  deviceType: z.enum(['mobile', 'pc']).describe('The target device type.'),
});
export type EnhanceDescriptionInput = z.infer<typeof EnhanceDescriptionInputSchema>;

// Output Schema
const EnhanceDescriptionOutputSchema = z.object({
  enhancedDescription: z.string().describe('A poetic and vivid description of the wallpaper.'),
});
export type EnhanceDescriptionOutput = z.infer<typeof EnhanceDescriptionOutputSchema>;

// Define a Genkit prompt to refine the description.
const refineDescriptionPrompt = ai.definePrompt({
  name: 'refineDescriptionPrompt',
  input: { schema: EnhanceDescriptionInputSchema },
  output: { schema: EnhanceDescriptionOutputSchema },
  prompt: `You are an aesthetic curator for AuraWall, a premium wallpaper gallery. 
  Your goal is to transform a simple title and concept into a poetic, evocative, and high-end "Aesthetic Description".
  
  The description should be concise (2-3 sentences), focusing on lighting, mood, color palette, and digital textures. 
  It should make the user feel the atmosphere of the image.
  
  Wallpaper Title: {{{title}}}
  Base Concept: {{{concept}}}
  Device Context: This is intended for a {{deviceType}} display.
  
  Format your response as a single cohesive paragraph.`,
});

// Define the Genkit flow.
const enhanceDescriptionFlow = ai.defineFlow(
  {
    name: 'enhanceDescriptionFlow',
    inputSchema: EnhanceDescriptionInputSchema,
    outputSchema: EnhanceDescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await refineDescriptionPrompt(input);
    if (!output) throw new Error('Failed to generate description enhancement.');
    return output;
  }
);

// Exported wrapper function for Next.js server actions.
export async function enhanceWallpaperDescription(input: EnhanceDescriptionInput): Promise<EnhanceDescriptionOutput> {
  return enhanceDescriptionFlow(input);
}
