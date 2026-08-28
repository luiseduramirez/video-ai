import fetch from 'node-fetch';

export interface VideoClip {
  id: string;
  source: 'unsplash' | 'pexels';
  url: string;
  duration?: number;
  thumbnail?: string;
  title?: string;
}

export class ClipsService {
  private unsplashApiUrl = 'https://api.unsplash.com/videos/search';
  private pexelsApiUrl = 'https://api.pexels.com/v1/videos/search';

  async searchClips(
    query: string,
    options: { minDuration?: number; maxDuration?: number; count?: number } = {}
  ): Promise<VideoClip[]> {
    try {
      const count = options.count || 3;
      console.log(`Searching for video clips: "${query}" (${count} results)`);

      const clips: VideoClip[] = [];

      // Try Unsplash first
      try {
        const unsplashClips = await this.searchUnsplash(query, count);
        clips.push(...unsplashClips);
      } catch (error) {
        console.warn('Unsplash search failed:', error);
      }

      // Try Pexels as fallback
      if (clips.length < count) {
        try {
          const pexelsClips = await this.searchPexels(query, count - clips.length);
          clips.push(...pexelsClips);
        } catch (error) {
          console.warn('Pexels search failed:', error);
        }
      }

      console.log(`✅ Found ${clips.length} video clips for: "${query}"`);
      return clips.slice(0, count);
    } catch (error) {
      console.error('Clips search error:', error);
      throw error;
    }
  }

  private async searchUnsplash(query: string, count: number): Promise<VideoClip[]> {
    const apiKey = process.env.UNSPLASH_API_KEY;
    if (!apiKey) {
      throw new Error('UNSPLASH_API_KEY not configured');
    }

    const response = await fetch(
      `${this.unsplashApiUrl}?query=${encodeURIComponent(query)}&per_page=${count}&order_by=popular`,
      {
        headers: {
          'Authorization': `Client-ID ${apiKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.statusText}`);
    }

    const data = (await response.json()) as {
      results: Array<{
        id: string;
        urls: { small: string };
        description: string;
        user: { name: string };
      }>;
    };

    return (
      data.results?.map((video) => ({
        id: video.id,
        source: 'unsplash' as const,
        url: video.urls.small,
        title: video.description || `Video by ${video.user.name}`,
      })) || []
    );
  }

  private async searchPexels(query: string, count: number): Promise<VideoClip[]> {
    const apiKey = process.env.PEXELS_API_KEY;
    if (!apiKey) {
      throw new Error('PEXELS_API_KEY not configured');
    }

    const response = await fetch(`${this.pexelsApiUrl}?query=${encodeURIComponent(query)}&per_page=${count}`, {
      headers: {
        'Authorization': apiKey,
      },
    });

    if (!response.ok) {
      throw new Error(`Pexels API error: ${response.statusText}`);
    }

    const data = (await response.json()) as {
      videos: Array<{
        id: number;
        image: string;
        duration: number;
        video_files: Array<{ link: string; quality: string }>;
      }>;
    };

    return (
      data.videos?.map((video) => {
        const videoFile = video.video_files?.[0];
        return {
          id: `pexels_${video.id}`,
          source: 'pexels' as const,
          url: videoFile?.link || video.image,
          duration: video.duration,
          thumbnail: video.image,
        };
      }) || []
    );
  }

  async generateAIVisuals(prompts: string[]): Promise<VideoClip[]> {
    // TODO: Integrate with Fal.ai or Stable Diffusion for AI-generated visuals
    console.log(`Generating AI visuals for ${prompts.length} prompts (not yet implemented)`);
    return [];
  }

  async getBackgroundMusic(mood: string, durationSeconds: number): Promise<{ url: string; title: string }> {
    // TODO: Integrate with Freesound API or YouTube Audio Library
    console.log(`Fetching background music: mood="${mood}", duration=${durationSeconds}s`);

    return {
      url: 'https://example.com/music.mp3',
      title: 'Background Music',
    };
  }

  async cacheClipsLocally(clips: VideoClip[]): Promise<string[]> {
    // TODO: Download and cache clips locally for faster composition
    console.log(`Caching ${clips.length} clips locally`);
    return clips.map((c) => c.url);
  }
}

export const clipsService = new ClipsService();
