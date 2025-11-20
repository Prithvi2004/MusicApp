'use server';
/**
 * @fileOverview A song search AI flow.
 *
 * - searchSongs - A function that handles the song search process.
 * - SearchSongsInput - The input type for the searchSongs function.
 * - SearchSongsOutput - The return type for the searchSongs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { searchSongs as searchSongsService } from '@/lib/search-service';
import { SongSchema } from '@/lib/types';

const SearchSongsInputSchema = z.object({
  query: z.string().describe('The search query for songs.'),
});
export type SearchSongsInput = z.infer<typeof SearchSongsInputSchema>;

const SearchSongsOutputSchema = z.object({
  songs: z.array(SongSchema),
});
export type SearchSongsOutput = z.infer<typeof SearchSongsOutputSchema>;

const searchTool = ai.defineTool(
    {
      name: 'searchSongs',
      description: 'Search for songs in the music library',
      inputSchema: z.object({ query: z.string() }),
      outputSchema: z.array(SongSchema),
    },
    async (input) => {
      console.log(`Searching for: ${input.query}`);
      return await searchSongsService(input.query);
    }
  );

export async function searchSongs(input: SearchSongsInput): Promise<SearchSongsOutput> {
  const songs = await searchTool(input);
  return { songs };
}
