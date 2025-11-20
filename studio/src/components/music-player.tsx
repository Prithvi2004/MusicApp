'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion } from 'framer-motion';

import { usePlayerStore } from '@/hooks/use-player';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';

export function MusicPlayer() {
  const { currentSong, isPlaying, togglePlay, volume, setVolume, play } = usePlayerStore();
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if(typeof window !== 'undefined') {
      audioRef.current = new Audio();
    }
  }, []);

  useEffect(() => {
    if (currentSong && audioRef.current) {
      if (audioRef.current.src !== currentSong.url) {
        audioRef.current.src = currentSong.url;
      }
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Error playing audio:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [currentSong, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);
  
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const updateProgress = () => {
        const duration = Number(currentSong?.duration) || 0;
        if (duration > 0) {
            setProgress((audio.currentTime / duration) * 100);
            setCurrentTime(audio.currentTime);
        }
    };
    
    const onEnded = () => {
        togglePlay();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', onEnded);
    
    return () => {
        audio.removeEventListener('timeupdate', updateProgress);
        audio.removeEventListener('ended', onEnded);
    };
  }, [currentSong?.duration, togglePlay]);
  
  const handleProgressChange = (value: number[]) => {
    const newProgress = value[0];
    setProgress(newProgress);
    if (audioRef.current) {
        const duration = Number(currentSong?.duration) || 0;
        audioRef.current.currentTime = (newProgress / 100) * duration;
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const totalDuration = Number(currentSong?.duration) || 0;

  if (!currentSong) return null;

  return (
    <motion.footer 
        initial={{ y: 150 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="fixed bottom-4 left-4 right-4 z-50 h-24 rounded-2xl p-4 glassmorphism"
    >
      <div className="flex h-full items-center justify-between">
        <div className="flex items-center gap-4 w-1/4 min-w-0">
          <Image
            src={currentSong.imageUrl}
            alt={currentSong.title}
            width={56}
            height={56}
            className="rounded-md"
          />
          <div className="truncate">
            <p className="font-bold truncate">{currentSong.title}</p>
            <p className="text-sm text-muted-foreground truncate">{currentSong.singers}</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 w-1/2">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="rounded-full">
              <SkipBack className="h-5 w-5" />
            </Button>
            <motion.div whileTap={{ scale: 0.9 }}>
              <Button
                variant="default"
                size="icon"
                className="h-12 w-12 rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30"
                onClick={togglePlay}
              >
                {isPlaying ? <Pause className="h-6 w-6 fill-primary-foreground" /> : <Play className="h-6 w-6 ml-1 fill-primary-foreground" />}
              </Button>
            </motion.div>
            <Button variant="ghost" size="icon" className="rounded-full">
              <SkipForward className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex w-full items-center gap-2 text-xs text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <Slider
              value={[progress]}
              onValueChange={handleProgressChange}
              max={100}
              step={1}
              className="w-full"
            />
            <span>{formatTime(totalDuration)}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 w-1/4 justify-end">
            <button onClick={() => setVolume(volume > 0 ? 0 : 0.5)}>
                {volume > 0 ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </button>
            <Slider
                value={[volume * 100]}
                onValueChange={(value) => setVolume(value[0] / 100)}
                max={100}
                step={1}
                className="w-24"
            />
        </div>

      </div>
    </motion.footer>
  );
}
