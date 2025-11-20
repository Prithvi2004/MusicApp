'use server';

/**
 * @fileOverview Generates playlist recommendations based on user listening history.
 *
 * - generatePlaylistRecommendations - A function that generates playlist recommendations.
 * - GeneratePlaylistRecommendationsInput - The input type for the generatePlaylistRecommendations function.
 * - GeneratePlaylistRecommendationsOutput - The return type for the generatePlaylistRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlaylistRecommendationsInputSchema = z.object({
  listeningHistory: z
    .string()
    .describe('A comma separated list of song names and artists of the user listening history.'),
});

export type GeneratePlaylistRecommendationsInput = z.infer<typeof GeneratePlaylistRecommendationsInputSchema>;

const GeneratePlaylistRecommendationsOutputSchema = z.object({
  playlistName: z.string().describe('The name of the generated playlist.'),
  playlistDescription: z.string().describe('A description of the generated playlist.'),
  songList: z.array(z.string()).describe('A list of song recommendations for the playlist.'),
});

export type GeneratePlaylistRecommendationsOutput = z.infer<typeof GeneratePlaylistRecommendationsOutputSchema>;

export async function generatePlaylistRecommendations(input: GeneratePlaylistRecommendationsInput): Promise<GeneratePlaylistRecommendationsOutput> {
  return generatePlaylistRecommendationsFlow(input);
}

const playlistRecommendationsPrompt = ai.definePrompt({
  name: 'playlistRecommendationsPrompt',
  input: {schema: GeneratePlaylistRecommendationsInputSchema},
  output: {schema: GeneratePlaylistRecommendationsOutputSchema},
  prompt: `You are a personal music assistant that is curating daily playlist recommendations for users.

  Based on the user's listening history, find 5-7 new songs the user would enjoy.

  Listening History: {{{listeningHistory}}}
  `,
});

const generatePlaylistRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePlaylistRecommendationsFlow',
    inputSchema: GeneratePlaylistRecommendationsInputSchema,
    outputSchema: GeneratePlaylistRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await playlistRecommendationsPrompt(input);
    return output!;
  }
);
