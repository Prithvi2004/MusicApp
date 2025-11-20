'use client';

import { useState } from 'react';
import { generatePlaylistRecommendations } from '@/ai/flows/generate-playlist-recommendations';
import { Button } from '@/components/ui/button';
import { Loader2, Music } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';

export function RecommendationsCard() {
  const [recommendations, setRecommendations] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await generatePlaylistRecommendations({
        listeningHistory: 'BIBA by Marshmello, Shayad by Arijit Singh, Ghungroo by Arijit Singh',
      });
      setRecommendations(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate recommendations.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between">
        <AnimatePresence mode="wait">
        {!recommendations && !isLoading && (
            <motion.div 
                key="initial"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col justify-between h-full"
            >
                <p className="text-muted-foreground">Get a personalized playlist based on your recent listening history.</p>
                <Button onClick={handleGenerate} className="w-full mt-4" disabled={isLoading}>
                    Generate My Daily Mix
                </Button>
            </motion.div>
        )}

        {isLoading && (
            <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center h-full"
            >
                <Loader2 className="h-10 w-10 animate-spin text-primary"/>
            </motion.div>
        )}

        {recommendations && (
            <motion.div 
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-2 overflow-y-auto h-full pr-2"
            >
                <h4 className="font-bold text-lg">{recommendations.playlistName}</h4>
                <p className="text-sm text-muted-foreground">{recommendations.playlistDescription}</p>
                <ul className="space-y-2 pt-2">
                    {recommendations.songList.map((song: string, index: number) => (
                        <li key={index} className="flex items-center gap-3 text-sm">
                            <Music className="h-4 w-4 text-primary" />
                            <span>{song}</span>
                        </li>
                    ))}
                </ul>
            </motion.div>
        )}
        </AnimatePresence>
    </div>
  );
}
