import type { Song, Album, Playlist } from './types';
import { PlaceHolderImages } from './placeholder-images';

const placeholderImageMap = PlaceHolderImages.reduce((acc, img) => {
  acc[img.id] = img.imageUrl;
  return acc;
}, {} as Record<string, string>);

export const mockSongs: Song[] = [
  {
    id: "https://www.jiosaavn.com/song/biba/ICERW0MFfQs",
    title: "BIBA",
    album: "BIBA",
    year: "2019",
    duration: "175",
    language: "hindi",
    singers: "Marshmello, Pritam",
    imageUrl: "https://c.saavncdn.com/987/BIBA-English-2019-20190201201359-500x500.jpg",
    perma_url: "https://www.jiosaavn.com/song/biba/ICERW0MFfQs",
    url: "https://aac.saavncdn.com/987/cd902d048c13e5ce6ca84cc409746a5d_160.mp4",
    lyrics: "Yeah, I'm a rockstar...\n...",
  },
  {
    id: "https://www.jiosaavn.com/song/shayad/KAMsYUdqAUE",
    title: "Shayad",
    album: "Love Aaj Kal",
    year: "2020",
    duration: "249",
    language: "hindi",
    singers: "Arijit Singh",
    imageUrl: "https://c.saavncdn.com/269/Love-Aaj-Kal-Hindi-2020-20200213181933-500x500.jpg",
    perma_url: "https://www.jiosaavn.com/song/shayad/KAMsYUdqAUE",
    url: "https://aac.saavncdn.com/269/aee95f734ce6ca372553931459392c6c_160.mp4",
    lyrics: "Shayad kabhi na keh sakoon main tumko\nYa phir kahoon toh tumse, sun lo...\nKehte hain khuda ne iss jahan mein sabhi ke liye\nKisi na kisi ko hai banaya har kisi ke liye",
  },
  {
    id: "https://www.jiosaavn.com/song/ghungroo/El1ddhB-AWw",
    title: "Ghungroo",
    album: "War",
    year: "2019",
    duration: "302",
    language: "hindi",
    singers: "Arijit Singh, Shilpa Rao",
    imageUrl: "https://c.saavncdn.com/026/War-Hindi-2019-20190927150444-500x500.jpg",
    perma_url: "https://www.jiosaavn.com/song/ghungroo/El1ddhB-AWw",
    url: "https://aac.saavncdn.com/026/a3dfcb1b38f8313495433241743a452c_160.mp4",
  },
  {
    id: "https://www.jiosaavn.com/song/kalank-title-track/GggwXSNJS1s",
    title: "Kalank (Title Track)",
    album: "Kalank",
    year: "2019",
    duration: "311",
    language: "hindi",
    singers: "Arijit Singh",
    imageUrl: "https://c.saavncdn.com/158/Kalank-Hindi-2019-20190417133342-500x500.jpg",
    perma_url: "https://www.jiosaavn.com/song/kalank-title-track/GggwXSNJS1s",
    url: "https://aac.saavncdn.com/158/3b3e34ae7363435868297595a05b2bab_160.mp4",
  },
];

export const mockAlbums: Album[] = [
  {
    id: '1',
    title: 'Future Nostalgia',
    year: '2020',
    imageUrl: placeholderImageMap['album-1'],
    songs: [],
  },
  {
    id: '2',
    title: 'After Hours',
    year: '2020',
    imageUrl: placeholderImageMap['album-2'],
    songs: [],
  },
];

export const mockPlaylists: Playlist[] = [
  {
    id: '1',
    title: 'Cyberpunk Dreams',
    imageUrl: placeholderImageMap['playlist-1'],
    songs: mockSongs.slice(0, 2),
  },
  {
    id: '2',
    title: 'Midnight Drive',
    imageUrl: placeholderImageMap['playlist-2'],
    songs: mockSongs.slice(2, 4),
  },
];

export const currentlyPlaying: Song = mockSongs[0];
