'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { animateAlbumArt } from '@/ai/flows/animate-album-art';
import { useToast } from '@/hooks/use-toast';

export function AnimatedAlbumArt({
  children,
  isPlaying,
}: {
  children: React.ReactNode;
  isPlaying: boolean;
}) {
  const [animatedSrc, setAnimatedSrc] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isPlaying && React.isValidElement(children) && children.props.src && !animatedSrc) {
      const imageUrl = children.props.src;
      
      const generateAnimation = async () => {
        try {
          const response = await animateAlbumArt({ albumArtDataUri: imageUrl });
          setAnimatedSrc(response.animatedAlbumArtDataUri);
        } catch (error) {
          console.error('Failed to animate album art:', error);
          toast({
            variant: "destructive",
            title: "Animation Failed",
            description: "Could not generate album art animation.",
          });
        }
      };

      // This is a slow process, so let's not block UI.
      // We are not awaiting this promise.
      generateAnimation();
    }
  }, [isPlaying, children, animatedSrc, toast]);

  const PulsingEffect = () => (
    <motion.div
        className="absolute inset-0 rounded-lg pointer-events-none"
        animate={{
          boxShadow: [
            "0 0 0px 2px hsla(var(--primary), 0.5), 0 0 20px 5px hsla(var(--primary), 0.3)",
            "0 0 0px 4px hsla(var(--primary), 0.5), 0 0 30px 10px hsla(var(--primary), 0.3)",
            "0 0 0px 2px hsla(var(--primary), 0.5), 0 0 20px 5px hsla(var(--primary), 0.3)",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
  );

  if (isPlaying) {
    if (animatedSrc) {
        // We can't just replace the src, as Image component won't re-render.
        // We need to clone the element and replace the src.
        return <>
            {React.cloneElement(children as React.ReactElement, { src: animatedSrc })}
            <PulsingEffect />
        </>;
    }
    return <>
        {children}
        <PulsingEffect />
    </>;
  }


  return <>{children}</>;
}
