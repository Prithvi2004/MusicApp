'use server';

/**
 * @fileOverview Animate Album Art Flow. Generates subtle animations for static album art using generative AI.
 *
 * - animateAlbumArt - A function that animates static album art.
 * - AnimateAlbumArtInput - The input type for the animateAlbumArt function.
 * - AnimateAlbumArtOutput - The return type for the animateAlbumArt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnimateAlbumArtInputSchema = z.object({
  albumArtDataUri: z
    .string()
    .describe(
      "The album art to animate, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnimateAlbumArtInput = z.infer<typeof AnimateAlbumArtInputSchema>;

const AnimateAlbumArtOutputSchema = z.object({
  animatedAlbumArtDataUri: z
    .string()
    .describe('The animated album art as a data URI.'),
});
export type AnimateAlbumArtOutput = z.infer<typeof AnimateAlbumArtOutputSchema>;

async function toDataUri(url: string): Promise<string> {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    const blob = await response.blob();
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}

export async function animateAlbumArt(input: AnimateAlbumArtInput): Promise<AnimateAlbumArtOutput> {
    if (!input.albumArtDataUri.startsWith('data:')) {
        const dataUri = await toDataUri(input.albumArtDataUri);
        return animateAlbumArtFlow({ albumArtDataUri: dataUri });
    }
    return animateAlbumArtFlow(input);
}

const animateAlbumArtFlow = ai.defineFlow(
  {
    name: 'animateAlbumArtFlow',
    inputSchema: AnimateAlbumArtInputSchema,
    outputSchema: AnimateAlbumArtOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
        model: 'googleai/gemini-2.5-flash-image-preview',
        prompt: [
          {
            media: {url: input.albumArtDataUri},
          },
          {
            text: 'Generate a subtly animated version of this album art, creating a glowing pulse effect. Ensure the animation is seamless and visually appealing.',
          },
        ],
        config: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      });
    return {animatedAlbumArtDataUri: media!.url!};
  }
);
