import type { Song } from "./types";
import { z } from "zod";

const SaavnSongSchema = z
  .object({
    id: z.string(),
    song: z.string().transform((title) => title.replace(/&quot;/g, '"')),
    album: z.string(),
    year: z.string(),
    duration: z.string(),
    language: z.string(),
    singers: z.string(),
    image: z.string().url(),
    perma_url: z.string().url().optional(),
    media_url: z.string().optional(),
  })
  .transform((song) => ({
    id: song.id,
    title: song.song,
    album: song.album,
    year: song.year,
    duration: song.duration,
    language: song.language,
    singers: song.singers,
    imageUrl: song.image.replace("150x150", "500x500"),
    perma_url: song.perma_url || "",
    url: song.media_url ? song.media_url.replace("http://", "https://") : "",
  }));

const SaavnSearchResponseSchema = z.array(SaavnSongSchema);

export async function searchSongs(query: string): Promise<Song[]> {
  if (!query) {
    return [];
  }

  try {
    // Use the JioSaavn API running locally
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5100";
    const response = await fetch(
      `${apiUrl}/song/?query=${encodeURIComponent(query)}&songdata=true`
    );
    if (!response.ok) {
      console.error("Failed to fetch from search API:", response.statusText);
      return [];
    }

    const json = await response.json();

    const parsed = SaavnSearchResponseSchema.safeParse(json);

    if (!parsed.success) {
      console.error("Failed to parse search API response:", parsed.error);
      return [];
    }

    return parsed.data.filter(
      (song) =>
        song.url && (song.url.includes(".mp4") || song.url.includes(".m4a"))
    );
  } catch (error) {
    console.error("An error occurred during search:", error);
    return [];
  }
}
