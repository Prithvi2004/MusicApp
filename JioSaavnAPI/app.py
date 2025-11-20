from flask import Flask, request, redirect, jsonify, json
import time
import jiosaavn
import os
from traceback import print_exc
from flask_cors import CORS
import logging
from logging.handlers import RotatingFileHandler
from datetime import datetime
from functools import lru_cache
import hashlib

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET", 'thankyoutonystark#weloveyou3000')

# Simple in-memory cache for API responses
@lru_cache(maxsize=200)
def cached_api_call(endpoint, query_string):
    """Cache API responses based on endpoint and query parameters"""
    return None  # Placeholder, actual caching handled in routes

# Enable CORS for all routes and origins
CORS(app, resources={
    r"/*": {
        "origins": "*",
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": "*",
        "expose_headers": "*",
        "supports_credentials": False,
        "max_age": 3600
    }
})

# Configure logging
if not os.path.exists('logs'):
    os.mkdir('logs')

# Create a custom formatter
log_formatter = logging.Formatter(
    '%(asctime)s | %(levelname)s | %(message)s',
    datefmt='%Y-%m-%d %H:%M:%S'
)

# File handler with rotation (10MB max, keep 10 backup files)
file_handler = RotatingFileHandler(
    'logs/jiosaavn_api.log',
    maxBytes=10 * 1024 * 1024,  # 10MB
    backupCount=10
)
file_handler.setFormatter(log_formatter)
file_handler.setLevel(logging.INFO)

# Console handler
console_handler = logging.StreamHandler()
console_handler.setFormatter(log_formatter)
console_handler.setLevel(logging.INFO)

# Configure app logger
app.logger.addHandler(file_handler)
app.logger.addHandler(console_handler)
app.logger.setLevel(logging.INFO)

# Disable default Flask logger output to avoid duplicates
logging.getLogger('werkzeug').setLevel(logging.WARNING)


@app.before_request
def log_request_info():
    """Log incoming request details"""
    request.start_time = time.time()
    # Skip logging for favicon and root path
    if request.path in ['/favicon.ico', '/']:
        return
    app.logger.info(f"REQUEST | {request.method} {request.path} | IP: {request.remote_addr} | Args: {dict(request.args)}")


@app.after_request
def log_response_info(response):
    """Log response details and execution time"""
    # Add security and accessibility headers
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS'
    response.headers['Access-Control-Allow-Headers'] = '*'
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['Cache-Control'] = 'public, max-age=300'
    
    # Skip logging for favicon and root path
    if request.path not in ['/favicon.ico', '/'] and hasattr(request, 'start_time'):
        duration = round((time.time() - request.start_time) * 1000, 2)  # milliseconds
        app.logger.info(f"RESPONSE | {request.method} {request.path} | Status: {response.status_code} | Duration: {duration}ms")
    return response


@app.errorhandler(Exception)
def handle_exception(e):
    """Log unhandled exceptions"""
    # Don't log 404s as errors
    if hasattr(e, 'code') and e.code == 404:
        return jsonify({"status": False, "error": "Not Found"}), 404
    
    app.logger.error(f"ERROR | {request.method} {request.path} | Exception: {str(e)}", exc_info=True)
    error = {
        "status": False,
        "error": str(e)
    }
    return jsonify(error), 500


@app.route('/')
def home():
    return redirect("https://cyberboysumanjay.github.io/JioSaavnAPI/")


@app.route('/favicon.ico')
def favicon():
    return '', 204


@app.route('/<path:path>', methods=['OPTIONS'])
def handle_options(path):
    """Handle preflight requests for CORS"""
    return '', 204


@app.route('/song/')
def search():
    lyrics = False
    songdata = True
    query = request.args.get('query')
    lyrics_ = request.args.get('lyrics')
    songdata_ = request.args.get('songdata')
    if lyrics_ and lyrics_.lower() != 'false':
        lyrics = True
    if songdata_ and songdata_.lower() != 'true':
        songdata = False
    if query:
        return jsonify(jiosaavn.search_for_song(query, lyrics, songdata))
    else:
        error = {
            "status": False,
            "error": 'Query is required to search songs!'
        }
        return jsonify(error)


@app.route('/song/get/')
def get_song():
    lyrics = False
    id = request.args.get('id')
    lyrics_ = request.args.get('lyrics')
    if lyrics_ and lyrics_.lower() != 'false':
        lyrics = True
    if id:
        resp = jiosaavn.get_song(id, lyrics)
        if not resp:
            error = {
                "status": False,
                "error": 'Invalid Song ID received!'
            }
            return jsonify(error)
        else:
            return jsonify(resp)
    else:
        error = {
            "status": False,
            "error": 'Song ID is required to get a song!'
        }
        return jsonify(error)


@app.route('/playlist/')
def playlist():
    lyrics = False
    query = request.args.get('query')
    lyrics_ = request.args.get('lyrics')
    if lyrics_ and lyrics_.lower() != 'false':
        lyrics = True
    if query:
        id = jiosaavn.get_playlist_id(query)
        songs = jiosaavn.get_playlist(id, lyrics)
        return jsonify(songs)
    else:
        error = {
            "status": False,
            "error": 'Query is required to search playlists!'
        }
        return jsonify(error)


@app.route('/album/')
def album():
    lyrics = False
    query = request.args.get('query')
    lyrics_ = request.args.get('lyrics')
    if lyrics_ and lyrics_.lower() != 'false':
        lyrics = True
    if query:
        id = jiosaavn.get_album_id(query)
        songs = jiosaavn.get_album(id, lyrics)
        return jsonify(songs)
    else:
        error = {
            "status": False,
            "error": 'Query is required to search albums!'
        }
        return jsonify(error)


@app.route('/lyrics/')
def lyrics():
    query = request.args.get('query')

    if query:
        try:
            if 'http' in query and 'saavn' in query:
                id = jiosaavn.get_song_id(query)
                lyrics = jiosaavn.get_lyrics(id)
            else:
                lyrics = jiosaavn.get_lyrics(query)
            response = {}
            response['status'] = True
            response['lyrics'] = lyrics
            return jsonify(response)
        except Exception as e:
            error = {
                "status": False,
                "error": str(e)
            }
            return jsonify(error)

    else:
        error = {
            "status": False,
            "error": 'Query containing song link or id is required to fetch lyrics!'
        }
        return jsonify(error)


@app.route('/result/')
def result():
    lyrics = False
    query = request.args.get('query')
    lyrics_ = request.args.get('lyrics')
    if lyrics_ and lyrics_.lower() != 'false':
        lyrics = True

    # For non-URL queries, return faster search results without full song data
    if 'saavn' not in query:
        # Use songdata=False for faster response (just search results)
        return jsonify(jiosaavn.search_for_song(query, lyrics, False))
    
    try:
        if '/song/' in query:
            print("Song")
            song_id = jiosaavn.get_song_id(query)
            song = jiosaavn.get_song(song_id, lyrics)
            return jsonify(song)

        elif '/album/' in query:
            print("Album")
            id = jiosaavn.get_album_id(query)
            songs = jiosaavn.get_album(id, lyrics)
            return jsonify(songs)

        elif '/playlist/' or '/featured/' in query:
            print("Playlist")
            id = jiosaavn.get_playlist_id(query)
            songs = jiosaavn.get_playlist(id, lyrics)
            return jsonify(songs)

    except Exception as e:
        print_exc()
        error = {
            "status": True,
            "error": str(e)
        }
        return jsonify(error)
    return None


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5100))
    app.logger.info('='*60)
    app.logger.info('JioSaavn API Server Starting...')
    app.logger.info(f'Local access: http://localhost:{port}')
    app.logger.info(f'Network access: http://0.0.0.0:{port}')
    app.logger.info('API is publicly accessible from any origin')
    app.logger.info('='*60)
    app.run(host='0.0.0.0', port=port, debug=True, use_reloader=True, threaded=True)
