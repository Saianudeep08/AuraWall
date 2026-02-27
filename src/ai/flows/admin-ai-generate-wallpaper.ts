'use server';
/**
 * @fileOverview This file implements a Genkit flow for admins to generate unique wallpaper images using AI based on text prompts.
 *
 * - adminAiGenerateWallpaper - A function that handles the AI-powered wallpaper generation and provides a URL for the generated image.
 * - AdminAiGenerateWallpaperInput - The input type for the adminAiGenerateWallpaper function.
 * - AdminAiGenerateWallpaperOutput - The return type for the adminAiGenerateWallpaper function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const AdminAiGenerateWallpaperInputSchema = z.object({
  promptText: z.string().describe('The text prompt describing the desired wallpaper image.'),
  deviceType: z.enum(['mobile', 'pc']).describe('The device type for which the wallpaper is intended (mobile or PC).'),
  format: z.enum(['lively', 'normal']).describe('The style format of the wallpaper (lively or normal).'),
});
export type AdminAiGenerateWallpaperInput = z.infer<typeof AdminAiGenerateWallpaperInputSchema>;

// Output Schema
const AdminAiGenerateWallpaperOutputSchema = z.object({
  message: z.string().describe('A message for the user indicating the status or outcome of the action.'),
  fileUrl: z.string().optional().describe('The URL of the generated wallpaper image in Firebase Storage.'),
});
export type AdminAiGenerateWallpaperOutput = z.infer<typeof AdminAiGenerateWallpaperOutputSchema>;

// Placeholder for Firebase Storage upload function
async function uploadBase64ImageToStorage(base64DataUri: string, filename: string): Promise<string> {
  console.warn('Placeholder: uploadBase64ImageToStorage called. Returning a dummy URL.');
  return `https://firebasestorage.googleapis.com/v0/b/your-project-id.appspot.com/o/wallpapers%2F${filename}.png?alt=media`;
}

// Define a Genkit prompt to construct the text instruction for the image generation model.
const imageGenerationInstructionPrompt = ai.definePrompt({
  name: 'imageGenerationInstructionPrompt',
  input: { schema: AdminAiGenerateWallpaperInputSchema },
  output: { schema: z.object({ text: z.string() }).describe('The final text prompt for image generation.') },
  prompt: `Create a detailed and vivid description for an AI image generation model to produce a unique, high-quality digital wallpaper.\n  \n  The wallpaper should incorporate the following:\n  - **Main subject/theme**: {{{promptText}}}\n  - **Intended for**: A {{deviceType}} device.\n  - **Desired style/mood**: {{format}}.\n\n  Ensure the description is rich in detail, specifying colors, textures, lighting, and composition to guide the image generation model effectively.\n  For 'lively' style, use bright, dynamic, and energetic elements. For 'normal' style, use balanced, harmonious, and potentially calming elements.\n  `,
});

// Define the Genkit flow for generating and storing wallpapers.
const adminAiGenerateWallpaperFlow = ai.defineFlow(
  {
    name: 'adminAiGenerateWallpaperFlow',
    inputSchema: AdminAiGenerateWallpaperInputSchema,
    outputSchema: AdminAiGenerateWallpaperOutputSchema,
  },
  async (input) => {
    // DISABLE THE AUTO-GENERATOR TO PREVENT CRASHING
    /*
    const { output: instructionOutput } = await imageGenerationInstructionPrompt(input);
    const textPromptForImageModel = instructionOutput.text;

    const { media } = await ai.generate({
      model: 'googleai/gemini-3.1-flash-image-preview', 
      prompt: textPromptForImageModel,
      config: {
        aspectRatio: input.deviceType === 'mobile' ? '9:16' : '16:9',
      },
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image: No media URL returned.');
    }

    const filename = `wallpaper-${Date.now()}-${input.deviceType}-${input.format}`;
    const fileUrl = await uploadBase64ImageToStorage(media.url, filename);

    return { 
      message: "Wallpaper generated successfully.",
      fileUrl 
    };
    */

    // INSTEAD: Just return a success message for manual mode
    return { 
      message: "Manual Upload Mode: Please generate the image in AI Studio and upload manually. Automatic generation is currently disabled to prevent application crashes." 
    };
  }
);

// Exported wrapper function for Next.js server actions.
export async function adminAiGenerateWallpaper(input: AdminAiGenerateWallpaperInput): Promise<AdminAiGenerateWallpaperOutput> {
  return adminAiGenerateWallpaperFlow(input);
}
