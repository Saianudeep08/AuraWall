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
  fileUrl: z.string().describe('The URL of the generated wallpaper image in Firebase Storage.'),
});
export type AdminAiGenerateWallpaperOutput = z.infer<typeof AdminAiGenerateWallpaperOutputSchema>;

// Placeholder for Firebase Storage upload function
// In a real application, this would be implemented in a separate service file (e.g., src/services/firebase-storage.ts)
// and would handle the actual upload of the base64 image data to Firebase Storage, returning a public URL.
async function uploadBase64ImageToStorage(base64DataUri: string, filename: string): Promise<string> {
  // IMPORTANT: This is a placeholder. Implement actual Firebase Storage upload here.
  // Example:
  // import { getStorage, ref, uploadString, getDownloadURL } from 'firebase/storage';
  // const storage = getStorage(firebaseApp); // Assuming firebaseApp is initialized
  // const storageRef = ref(storage, `wallpapers/${filename}.png`);
  // await uploadString(storageRef, base64DataUri, 'data_url');
  // const downloadURL = await getDownloadURL(storageRef);
  // return downloadURL;

  console.warn('Placeholder: uploadBase64ImageToStorage called. Returning a dummy URL.');
  // Returning a dummy URL for now. A real implementation would upload the data URI and return the actual download URL.
  return `https://firebasestorage.googleapis.com/v0/b/your-project-id.appspot.com/o/wallpapers%2F${filename}.png?alt=media`;
}

// Define a Genkit prompt to construct the text instruction for the image generation model.
// This separates the prompt templating logic from the image generation call itself.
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
    // First, use the defined prompt to construct the detailed text instruction for image generation.
    const { output: instructionOutput } = await imageGenerationInstructionPrompt(input);
    const textPromptForImageModel = instructionOutput.text;

    // Now, call the image generation model directly using ai.generate.
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001', // Explicitly use Imagen 4 for text-to-image
      prompt: textPromptForImageModel, // Pass the generated detailed instruction
      config: {
        // Set aspect ratio based on device type for optimal wallpaper fit.
        // Imagen 4 supports '16:9' (PC) and '9:16' (mobile).
        aspectRatio: input.deviceType === 'mobile' ? '9:16' : '16:9',
      },
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image: No media URL returned.');
    }

    // Generate a unique filename for the image in Firebase Storage.
    const filename = `wallpaper-${Date.now()}-${input.deviceType}-${input.format}`;

    // Upload the generated base64 image data to Firebase Storage and get its public URL.
    const fileUrl = await uploadBase64ImageToStorage(media.url, filename);

    return { fileUrl };
  }
);

// Exported wrapper function for Next.js server actions.
export async function adminAiGenerateWallpaper(input: AdminAiGenerateWallpaperInput): Promise<AdminAiGenerateWallpaperOutput> {
  return adminAiGenerateWallpaperFlow(input);
}
