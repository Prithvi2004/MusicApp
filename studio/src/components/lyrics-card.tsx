'use client';

import { usePlayerStore } from '@/hooks/use-player';
import { Song } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';

interface LyricsCardProps {
    song: Song;
}

export function LyricsCard({ song: initialSong }: LyricsCardProps) {
    const { currentSong } = usePlayerStore();
    const songToDisplay = currentSong || initialSong;

    return (
        <ScrollArea className="h-full max-h-[18rem]">
            {songToDisplay.lyrics ? (
                <p className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                    {songToDisplay.lyrics}
                </p>
            ) : (
                <div className="flex h-full items-center justify-center">
                    <p className="text-muted-foreground italic">No lyrics available for this song.</p>
                </div>
            )}
        </ScrollArea>
    );
}
