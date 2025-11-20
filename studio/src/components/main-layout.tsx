'use client';

import { Sidebar } from '@/components/sidebar';
import { MusicPlayer } from '@/components/music-player';

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar />
      <main className="pb-28 pl-24 pr-4 pt-4 lg:pl-28 lg:pr-8">
        {children}
      </main>
      <MusicPlayer />
    </div>
  );
}
