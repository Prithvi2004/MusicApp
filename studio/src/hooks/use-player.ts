import { create } from 'zustand';
import type { Song } from '@/lib/types';

interface PlayerState {
  isPlaying: boolean;
  currentSong: Song | null;
  volume: number;
  setVolume: (volume: number) => void;
  play: (song: Song) => void;
  pause: () => void;
  togglePlay: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  isPlaying: false,
  currentSong: null,
  volume: 0.5,
  setVolume: (volume) => set({ volume }),
  play: (song) => {
    const { currentSong, isPlaying } = get();
    // If the same song is already playing, do nothing.
    // If it's paused, just play.
    if (currentSong?.id === song.id) {
        if (!isPlaying) {
            set({ isPlaying: true });
        }
    } else {
        set({ currentSong: song, isPlaying: true });
    }
  },
  pause: () => set({ isPlaying: false }),
  togglePlay: () => {
    const { isPlaying, currentSong } = get();
    if (currentSong) {
      set({ isPlaying: !isPlaying });
    }
  },
}));
