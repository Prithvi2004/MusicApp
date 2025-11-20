import { z } from 'zod';

export const SongSchema = z.object({
    id: z.string(),
    title: z.string(),
    album: z.string(),
    year: z.string(),
    duration: z.string(),
    language: z.string(),
    singers: z.string(),
    imageUrl: z.string(),
    perma_url: z.string(),
    url: z.string(),
    lyrics: z.string().optional(),
});

export type Song = z.infer<typeof SongSchema>;


export interface Playlist {
  id: string;
  title: string;
  imageUrl: string;
  songs: Song[];
}

export interface Album {
  id: string;
  title: string;
  year: string;
  imageUrl: string;
  songs: Song[];
}
