'use client';

import Image from 'next/image';
import { usePlayerStore } from '@/hooks/use-player';
import type { Playlist } from '@/lib/types';
import { motion } from 'framer-motion';

interface PlaylistCardProps {
    playlist: Playlist;
}

export function PlaylistCard({ playlist }: PlaylistCardProps) {
    const { play } = usePlayerStore();

    return (
        <div className="space-y-3 overflow-y-auto h-full pr-2">
            {playlist.songs.map((song) => (
                <motion.div 
                    key={song.id} 
                    className="flex items-center gap-4 hover:bg-white/10 p-2 rounded-lg cursor-pointer" 
                    onClick={() => play(song)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <Image src={song.imageUrl} alt={song.title} width={48} height={48} className="rounded-md" />
                    <div>
                        <p className="font-semibold">{song.title}</p>
                        <p className="text-sm text-muted-foreground">{song.singers}</p>
                    </div>
                </motion.div>
            ))}
        </div>
    )
}
