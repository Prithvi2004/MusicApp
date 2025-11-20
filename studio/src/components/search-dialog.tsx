'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { searchSongs } from '@/ai/flows/search-songs-flow';
import type { Song } from '@/lib/types';
import { usePlayerStore } from '@/hooks/use-player';
import Image from 'next/image';
import { Loader2 } from 'lucide-react';
import { useDebounce } from '@/hooks/use-debounce';

export function SearchDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { play } = usePlayerStore();
  const debouncedQuery = useDebounce(query, 300);

  const handleSearch = useCallback(async (searchQuery: string) => {
    if (searchQuery.trim() === '') {
      setResults([]);
      return;
    }
    setIsLoading(true);
    try {
      const response = await searchSongs({ query: searchQuery });
      setResults(response.songs);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    handleSearch(debouncedQuery);
  }, [debouncedQuery, handleSearch]);

  const handleSelectSong = (song: Song) => {
    play(song);
    setIsOpen(false);
  };
  
  const openDialog = () => {
    setQuery('');
    setResults([]);
    setIsOpen(true);
  }

  return (
    <>
      <Input
        type="search"
        placeholder="Search for songs, artists, albums..."
        className="w-full bg-transparent text-lg focus-visible:ring-offset-0 focus-visible:ring-primary cursor-pointer"
        onFocus={openDialog}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        readOnly
      />
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[625px] glassmorphism">
          <DialogHeader>
            <DialogTitle>Search</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4">
            <Input
              type="search"
              placeholder="Search for songs, artists, albums..."
              className="w-full bg-transparent text-lg focus-visible:ring-offset-0 focus-visible:ring-primary"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            <div className="relative h-96 overflow-y-auto">
                {isLoading ? (
                    <div className="flex justify-center items-center h-full">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                ) : (
                    results.length > 0 ? (
                        <ul>
                            {results.map((song) => (
                            <li
                                key={song.id}
                                className="flex items-center gap-4 p-2 rounded-lg cursor-pointer hover:bg-white/10"
                                onClick={() => handleSelectSong(song)}
                            >
                                <Image src={song.imageUrl} alt={song.title} width={40} height={40} className="rounded-md" />
                                <div>
                                <p className="font-semibold">{song.title}</p>
                                <p className="text-sm text-muted-foreground">{song.singers}</p>
                                </div>
                            </li>
                            ))}
                        </ul>
                    ) : (
                        query && !isLoading && (
                            <div className="text-center text-muted-foreground pt-10">
                                No results found for "{query}"
                            </div>
                        )
                    )
                )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
