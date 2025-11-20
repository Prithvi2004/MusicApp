# **App Name**: CosmicStream

## Core Features:

- Universal Search: Search for songs, albums, and playlists using the universal search endpoint with song name, URL, album URL, and playlist URL. Endpoint: http://127.0.0.1:5100/result/?query=<query-or-link>&lyrics=true.
- Song Playback: Play songs from the Song endpoint: http://127.0.0.1:5100/song/?query=<song-link>&lyrics=true.  Include a functional audio player mock, play/pause and volume states.
- Playlist Display: Fetch and display playlists from the Playlist endpoint: http://127.0.0.1:5100/playlist/?query=<playlist-link>&lyrics=true.
- Album Display: Fetch and display albums from the Album endpoint: http://127.0.0.1:5100/album/?query=<album-link>&lyrics=true.
- Lyrics Fetch: Fetch and display lyrics using the Lyrics endpoint: http://127.0.0.1:5100/lyrics/?query=<song-link-or-song-id>&lyrics=true. Allow users to display song lyrics, if present.
- Recommendations Tool: AI powered recommendation tool generates playlist suggestions based on user listening habits. Uses AI reasoning tool to find similar musical tastes and generate daily suggestions.
- Animated Album Art: Use generative AI to animate static album art. This will enhance user experience

## Style Guidelines:

- Primary color: Cyberpunk Pink (#FF77FF) to evoke a futuristic, energetic feel, reminiscent of neon lights in deep space.
- Background color: Obsidian (#121212), a dark, almost black, shade creating a deep space backdrop for content to stand out.
- Accent color: Electric Blue (#7DF9FF) to complement the pink, providing interactive highlights and visual interest.
- Headline font: 'Inter', a clean sans-serif font for headers to provide a premium, futuristic look with slightly wide tracking.
- Body font: 'Inter', a clean sans-serif for informational text. Note: currently only Google Fonts are supported.
- Lucide-react icons, with neon outlines for a high-tech feel.
- Bento Grid layout for the dashboard to keep everything organized yet fluid.
- Subtle spring animations on button clicks for tactile feedback using Framer Motion.
- Staggered fade-in effect for grid items upon page load using Framer Motion.
- Waveform visualization or animated glowing pulse around album art when music is playing, implemented with Framer Motion.