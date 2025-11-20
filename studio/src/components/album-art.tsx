'use client';

import Image from 'next/image';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { usePlayerStore } from '@/hooks/use-player';
import type { Song } from '@/lib/types';
import { Button } from './ui/button';
import { Play } from 'lucide-react';
import { AnimatedAlbumArt } from './animated-album-art';

interface AlbumArtProps {
  song: Song;
}

export function AlbumArt({ song }: AlbumArtProps) {
  const { currentSong, isPlaying, play } = usePlayerStore();
  const isThisSongPlaying = currentSong?.id === song.id && isPlaying;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [-10, 10]);
  const rotateY = useTransform(x, [-100, 100], [10, -10]);

  return (
    <motion.div
      className="relative flex h-full flex-col items-center justify-center gap-4"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ perspective: 400 }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="group relative h-56 w-56 cursor-pointer"
        onClick={() => play(song)}
      >
        <AnimatedAlbumArt isPlaying={isThisSongPlaying}>
            <Image
                src={song.imageUrl}
                alt={song.title}
                width={224}
                height={224}
                className="rounded-lg shadow-2xl shadow-black/50"
            />
        </AnimatedAlbumArt>
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg"
        >
          <Button variant="ghost" size="icon" className="h-16 w-16 bg-primary/80 hover:bg-primary rounded-full">
            <Play className="h-8 w-8 fill-primary-foreground text-primary-foreground" />
          </Button>
        </motion.div>
      </motion.div>
      <div className="text-center">
        <h4 className="text-lg font-bold">{song.title}</h4>
        <p className="text-muted-foreground">{song.singers}</p>
      </div>
    </motion.div>
  );
}
