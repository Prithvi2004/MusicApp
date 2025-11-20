import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry
import endpoints
import helper
import json
from traceback import print_exc
import re
from concurrent.futures import ThreadPoolExecutor, as_completed
from functools import lru_cache
import hashlib

# Create a session with optimized retry strategy and connection pooling
session = requests.Session()
retry_strategy = Retry(
    total=2,  # Reduced retries
    backoff_factor=0.3,  # Faster backoff
    status_forcelist=[429, 500, 502, 503, 504],
    allowed_methods=["HEAD", "GET", "OPTIONS"]
)
adapter = HTTPAdapter(
    max_retries=retry_strategy,
    pool_connections=30,  # Increased pool
    pool_maxsize=30,
    pool_block=False
)
session.mount("http://", adapter)
session.mount("https://", adapter)

# Set proper headers to avoid being blocked
session.headers.update({
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.5',
    'Accept-Encoding': 'gzip, deflate',
    'Connection': 'keep-alive',
    'Upgrade-Insecure-Requests': '1'
})


def search_for_song(query, lyrics, songdata):
    if query.startswith('http') and 'saavn.com' in query:
        id = get_song_id(query)
        return get_song(id, lyrics)

    search_base_url = endpoints.search_base_url+query
    response = session.get(search_base_url, timeout=5).text.encode().decode('unicode-escape')
    pattern = r'\(From "([^"]+)"\)'
    response = json.loads(re.sub(pattern, r"(From '\1')", response))
    song_response = response['songs']['data']
    if not songdata:
        return song_response
    
    # Parallel processing for multiple songs with 10 workers
    songs = []
    with ThreadPoolExecutor(max_workers=10) as executor:
        future_to_song = {executor.submit(get_song, song['id'], lyrics): song for song in song_response}
        for future in as_completed(future_to_song):
            song_data = future.result()
            if song_data:
                songs.append(song_data)
    return songs


@lru_cache(maxsize=500)
def get_song(id, lyrics):
    try:
        song_details_base_url = endpoints.song_details_base_url+id
        song_response = session.get(
            song_details_base_url, timeout=5).text.encode().decode('unicode-escape')
        song_response = json.loads(song_response)
        song_data = helper.format_song(song_response[id], lyrics)
        if song_data:
            return song_data
    except:
        return None


def get_song_id(url):
    try:
        res = session.get(url, timeout=8)
        res.raise_for_status()
        try:
            return(res.text.split('"pid":"'))[1].split('","')[0]
        except IndexError:
            return res.text.split('"song":{"type":"')[1].split('","image":')[0].split('"id":"')[-1]
    except Exception as e:
        print(f"Error fetching song ID: {e}")
        raise


def get_album(album_id, lyrics):
    songs_json = []
    try:
        response = session.get(endpoints.album_details_base_url+album_id, timeout=5)
        if response.status_code == 200:
            songs_json = response.text.encode().decode('unicode-escape')
            songs_json = json.loads(songs_json)
            return helper.format_album(songs_json, lyrics)
    except Exception as e:
        print(e)
        return None


def get_album_id(input_url):
    res = session.get(input_url, timeout=5)
    try:
        return res.text.split('"album_id":"')[1].split('"')[0]
    except IndexError:
        return res.text.split('"page_id","')[1].split('","')[0]


def get_playlist(listId, lyrics):
    try:
        response = session.get(endpoints.playlist_details_base_url+listId, timeout=5)
        if response.status_code == 200:
            songs_json = response.text.encode().decode('unicode-escape')
            songs_json = json.loads(songs_json)
            return helper.format_playlist(songs_json, lyrics)
        return None
    except Exception:
        print_exc()
        return None


def get_playlist_id(input_url):
    res = session.get(input_url, timeout=5).text
    try:
        return res.split('"type":"playlist","id":"')[1].split('"')[0]
    except IndexError:
        return res.split('"page_id","')[1].split('","')[0]


def get_lyrics(id):
    url = endpoints.lyrics_base_url+id
    lyrics_json = session.get(url, timeout=5).text
    lyrics_text = json.loads(lyrics_json)
    return lyrics_text['lyrics']
