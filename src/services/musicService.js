import SpotifyWebApi from 'spotify-web-api-js';

/**
 * Spotify Music Integration Service
 * Provides workout playlists, mood-based recommendations, BPM matching
 */
export class SpotifyMusicService {
  constructor() {
    this.spotify = new SpotifyWebApi();
    this.accessToken = null;
    this.isAuthenticated = false;
    this.currentPlayback = null;
  }

  /**
   * Initialize Spotify authentication
   */
  async authenticate() {
    // Spotify OAuth flow
    const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
    const redirectUri = `${window.location.origin}/spotify/callback`;
    const scopes = [
      'user-read-playback-state',
      'user-modify-playback-state',
      'user-read-currently-playing',
      'playlist-read-private',
      'playlist-modify-public',
      'user-library-read',
      'streaming'
    ];

    const authUrl = `https://accounts.spotify.com/authorize?client_id=${clientId}&response_type=token&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(scopes.join(' '))}`;

    // Open Spotify auth in popup
    const popup = window.open(authUrl, 'Spotify Auth', 'width=500,height=700');

    // Listen for token from callback
    return new Promise((resolve) => {
      window.addEventListener('message', (event) => {
        if (event.data.type === 'spotify-token') {
          this.accessToken = event.data.token;
          this.spotify.setAccessToken(this.accessToken);
          this.isAuthenticated = true;
          localStorage.setItem('spotify_token', this.accessToken);
          popup?.close();
          resolve(true);
        }
      });
    });
  }

  /**
   * Get workout playlists by intensity
   */
  async getWorkoutPlaylists(intensity = 'medium') {
    if (!this.isAuthenticated) {
      throw new Error('Not authenticated with Spotify');
    }

    try {
      const queries = {
        low: 'chill workout yoga stretching',
        medium: 'workout gym training motivation',
        high: 'intense workout beast mode hiit',
        cardio: 'running cardio edm upbeat',
        strength: 'power lifting strength training metal rock'
      };

      const results = await this.spotify.searchPlaylists(queries[intensity] || queries.medium, {
        limit: 20
      });

      return results.playlists.items.map(playlist => ({
        id: playlist.id,
        name: playlist.name,
        description: playlist.description,
        image: playlist.images[0]?.url,
        tracks: playlist.tracks.total,
        owner: playlist.owner.display_name,
        url: playlist.external_urls.spotify
      }));
    } catch (error) {
      console.error('Playlist fetch error:', error);
      return [];
    }
  }

  /**
   * Get BPM-matched tracks for workout
   */
  async getBPMMatchedTracks(targetBPM, workoutType = 'general') {
    try {
      // Search for tracks with specific BPM range
      const minBPM = targetBPM - 10;
      const maxBPM = targetBPM + 10;

      const genreMap = {
        cardio: 'edm dance pop',
        strength: 'rock metal hip-hop',
        yoga: 'ambient chill instrumental',
        hiit: 'electronic trap dubstep',
        general: 'workout motivation'
      };

      const results = await this.spotify.searchTracks(
        `${genreMap[workoutType]} genre:${genreMap[workoutType].split(' ')[0]}`,
        { limit: 50 }
      );

      // Get audio features to filter by BPM
      const trackIds = results.tracks.items.map(t => t.id);
      const audioFeatures = await this.spotify.getAudioFeaturesForTracks(trackIds);

      const matchedTracks = results.tracks.items
        .map((track, index) => ({
          ...track,
          audioFeatures: audioFeatures.audio_features[index]
        }))
        .filter(track => {
          const bpm = track.audioFeatures?.tempo;
          return bpm >= minBPM && bpm <= maxBPM;
        })
        .map(track => ({
          id: track.id,
          name: track.name,
          artist: track.artists.map(a => a.name).join(', '),
          album: track.album.name,
          image: track.album.images[0]?.url,
          duration: track.duration_ms,
          bpm: Math.round(track.audioFeatures.tempo),
          energy: track.audioFeatures.energy,
          url: track.external_urls.spotify,
          uri: track.uri
        }));

      return matchedTracks;
    } catch (error) {
      console.error('BPM matching error:', error);
      return [];
    }
  }

  /**
   * Generate mood-based workout playlist
   */
  async generateMoodPlaylist(mood, duration = 60) {
    try {
      const moodSeeds = {
        motivated: {
          targetEnergy: 0.8,
          targetValence: 0.7,
          genres: ['workout', 'power', 'edm']
        },
        calm: {
          targetEnergy: 0.3,
          targetValence: 0.5,
          genres: ['ambient', 'chill', 'yoga']
        },
        energetic: {
          targetEnergy: 0.9,
          targetValence: 0.8,
          genres: ['electronic', 'dance', 'hip-hop']
        },
        focused: {
          targetEnergy: 0.6,
          targetValence: 0.6,
          genres: ['instrumental', 'deep-house', 'techno']
        },
        powerful: {
          targetEnergy: 0.9,
          targetValence: 0.6,
          genres: ['metal', 'rock', 'trap']
        }
      };

      const params = moodSeeds[mood] || moodSeeds.motivated;

      const recommendations = await this.spotify.getRecommendations({
        seed_genres: params.genres,
        target_energy: params.targetEnergy,
        target_valence: params.targetValence,
        limit: Math.floor(duration / 3) // ~3 min per song
      });

      return recommendations.tracks.map(track => ({
        id: track.id,
        name: track.name,
        artist: track.artists.map(a => a.name).join(', '),
        album: track.album.name,
        image: track.album.images[0]?.url,
        duration: track.duration_ms,
        url: track.external_urls.spotify,
        uri: track.uri,
        preview: track.preview_url
      }));
    } catch (error) {
      console.error('Mood playlist generation error:', error);
      return [];
    }
  }

  /**
   * Play track/playlist on user's Spotify
   */
  async play(uris, deviceId = null) {
    if (!this.isAuthenticated) {
      throw new Error('Not authenticated');
    }

    try {
      const playOptions = {
        uris: Array.isArray(uris) ? uris : [uris]
      };

      if (deviceId) {
        playOptions.device_id = deviceId;
      }

      await this.spotify.play(playOptions);
      return true;
    } catch (error) {
      console.error('Playback error:', error);
      return false;
    }
  }

  /**
   * Pause playback
   */
  async pause() {
    try {
      await this.spotify.pause();
      return true;
    } catch (error) {
      console.error('Pause error:', error);
      return false;
    }
  }

  /**
   * Skip to next track
   */
  async next() {
    try {
      await this.spotify.skipToNext();
      return true;
    } catch (error) {
      console.error('Skip error:', error);
      return false;
    }
  }

  /**
   * Get currently playing track
   */
  async getCurrentlyPlaying() {
    try {
      const playback = await this.spotify.getMyCurrentPlayingTrack();
      
      if (!playback || !playback.item) {
        return null;
      }

      this.currentPlayback = {
        track: playback.item.name,
        artist: playback.item.artists.map(a => a.name).join(', '),
        album: playback.item.album.name,
        image: playback.item.album.images[0]?.url,
        duration: playback.item.duration_ms,
        progress: playback.progress_ms,
        isPlaying: playback.is_playing,
        uri: playback.item.uri
      };

      return this.currentPlayback;
    } catch (error) {
      console.error('Current playback error:', error);
      return null;
    }
  }

  /**
   * Create workout playlist
   */
  async createWorkoutPlaylist(name, trackUris, description = '') {
    try {
      const user = await this.spotify.getMe();
      
      const playlist = await this.spotify.createPlaylist(user.id, {
        name,
        description: description || `GymVerse workout playlist - ${new Date().toLocaleDateString()}`,
        public: false
      });

      await this.spotify.addTracksToPlaylist(playlist.id, trackUris);

      return {
        id: playlist.id,
        name: playlist.name,
        url: playlist.external_urls.spotify
      };
    } catch (error) {
      console.error('Playlist creation error:', error);
      return null;
    }
  }

  /**
   * Get workout suggestions based on exercise type
   */
  getWorkoutMusicSuggestions(exerciseType) {
    const suggestions = {
      warmup: {
        bpm: 100,
        mood: 'calm',
        intensity: 'low',
        description: 'Light music to prepare your body'
      },
      cardio: {
        bpm: 140,
        mood: 'energetic',
        intensity: 'high',
        description: 'High-energy tracks to keep you moving'
      },
      strength: {
        bpm: 120,
        mood: 'powerful',
        intensity: 'medium',
        description: 'Powerful beats for maximum strength'
      },
      hiit: {
        bpm: 160,
        mood: 'energetic',
        intensity: 'high',
        description: 'Intense tracks for interval training'
      },
      yoga: {
        bpm: 80,
        mood: 'calm',
        intensity: 'low',
        description: 'Relaxing music for mindfulness'
      },
      cooldown: {
        bpm: 90,
        mood: 'calm',
        intensity: 'low',
        description: 'Soothing tracks for recovery'
      }
    };

    return suggestions[exerciseType] || suggestions.cardio;
  }

  /**
   * Auto-generate workout playlist with phases
   */
  async createPhaseBasedPlaylist(workoutPhases) {
    const allTracks = [];

    for (const phase of workoutPhases) {
      const suggestion = this.getWorkoutMusicSuggestions(phase.type);
      const tracks = await this.getBPMMatchedTracks(suggestion.bpm, phase.type);
      
      // Select tracks based on phase duration
      const phaseDuration = phase.duration * 60 * 1000; // Convert to ms
      let totalDuration = 0;
      const phaseTracks = [];

      for (const track of tracks) {
        if (totalDuration >= phaseDuration) break;
        phaseTracks.push(track);
        totalDuration += track.duration;
      }

      allTracks.push(...phaseTracks);
    }

    return allTracks;
  }

  /**
   * Check authentication status
   */
  checkAuth() {
    const token = localStorage.getItem('spotify_token');
    if (token) {
      this.accessToken = token;
      this.spotify.setAccessToken(token);
      this.isAuthenticated = true;
      return true;
    }
    return false;
  }

  /**
   * Logout
   */
  logout() {
    this.accessToken = null;
    this.isAuthenticated = false;
    localStorage.removeItem('spotify_token');
  }
}

// Export singleton
export const spotifyMusic = new SpotifyMusicService();

/**
 * YouTube Music Fallback (for users without Spotify)
 */
export class YouTubeMusicService {
  constructor() {
    this.apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
  }

  /**
   * Search YouTube for workout music
   */
  async searchWorkoutMusic(query, maxResults = 10) {
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodeURIComponent(query + ' workout music')}&maxResults=${maxResults}&key=${this.apiKey}`
      );

      const data = await response.json();

      return data.items.map(item => ({
        id: item.id.videoId,
        title: item.snippet.title,
        thumbnail: item.snippet.thumbnails.high.url,
        channel: item.snippet.channelTitle,
        url: `https://www.youtube.com/watch?v=${item.id.videoId}`
      }));
    } catch (error) {
      console.error('YouTube search error:', error);
      return [];
    }
  }
}

export const youtubeMusic = new YouTubeMusicService();
