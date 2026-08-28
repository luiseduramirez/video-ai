'use client';

import { useState } from 'axios';
import axios from 'axios';

interface Video {
  id: string;
  title: string;
  url: string;
  duration: number;
  status: string;
  created_at: string;
}

export function useVideoLibrary() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
  const userId = 'guest'; // TODO: Get from auth

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await axios.get(`${apiUrl}/api/videos`, {
        params: { userId, limit: 50 },
      });

      setVideos(response.data.videos || []);
    } catch (err) {
      const errorMessage = axios.isAxiosError(err)
        ? err.response?.data?.error
        : 'Failed to fetch videos';
      setError(errorMessage || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const deleteVideo = async (videoId: string) => {
    try {
      await axios.delete(`${apiUrl}/api/videos/${videoId}`);
      setVideos(videos.filter((v) => v.id !== videoId));
    } catch (err) {
      const errorMessage = axios.isAxiosError(err)
        ? err.response?.data?.error
        : 'Failed to delete video';
      setError(errorMessage || 'An error occurred');
    }
  };

  return {
    videos,
    loading,
    error,
    fetchVideos,
    deleteVideo,
  };
}
