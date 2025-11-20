'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/main-layout';
import { BentoGrid, BentoGridItem } from '@/components/bento-grid';
import { Search, Music, ListMusic, MicVocal, Bot } from 'lucide-react';
import { currentlyPlaying, mockSongs, mockPlaylists } from '@/lib/mock-data';
import { AlbumArt } from '@/components/album-art';
import { RecommendationsCard } from '@/components/recommendations-card';
import { LyricsCard } from '@/components/lyrics-card';
import { Input } from '@/components/ui/input';
import { PlaylistCard } from '@/components/playlist-card';
import { SearchDialog } from '@/components/search-dialog';
import type { Song } from '@/lib/types';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const items = [
    {
      title: "Now Playing",
      header: (
        <div className="flex items-center gap-4">
          <Music className="h-6 w-6 text-primary" />
          <h3 className="text-xl font-headline tracking-wider">Now Playing</h3>
        </div>
      ),
      className: "col-span-12 md:col-span-6 lg:col-span-4",
      content: <AlbumArt song={currentlyPlaying} />,
    },
    {
      title: "Search",
      header: (
        <div className="flex items-center gap-4">
          <Search className="h-6 w-6 text-primary" />
          <h3 className="text-xl font-headline tracking-wider">Search</h3>
        </div>
      ),
      className: "col-span-12 md:col-span-6 lg:col-span-5",
      content: (
        <div className="flex h-full items-center">
            <SearchDialog />
        </div>
      )
    },
    {
        title: "AI Recommendations",
        header: (
          <div className="flex items-center gap-4">
            <Bot className="h-6 w-6 text-primary" />
            <h3 className="text-xl font-headline tracking-wider">AI Mix</h3>
          </div>
        ),
        className: "col-span-12 md:col-span-6 lg:col-span-3",
        content: <RecommendationsCard />,
    },
    {
        title: "Lyrics",
        header: (
          <div className="flex items-center gap-4">
            <MicVocal className="h-6 w-6 text-primary" />
            <h3 className="text-xl font-headline tracking-wider">Lyrics</h3>
          </div>
        ),
        className: "col-span-12 md:col-span-6 lg:col-span-7",
        content: <LyricsCard song={mockSongs[1]} />,
      },
      {
        title: "Playlist",
        header: (
          <div className="flex items-center gap-4">
            <ListMusic className="h-6 w-6 text-primary" />
            <h3 className="text-xl font-headline tracking-wider">{mockPlaylists[0].title}</h3>
          </div>
        ),
        className: "col-span-12 md:col-span-12 lg:col-span-5",
        content: <PlaylistCard playlist={mockPlaylists[0]} />
      },
  ];

  return (
    <MainLayout>
      <BentoGrid>
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            header={item.header}
            className={item.className}
            content={item.content}
          />
        ))}
      </BentoGrid>
    </MainLayout>
  );
}
