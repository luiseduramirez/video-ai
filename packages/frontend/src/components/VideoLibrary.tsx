'use client';

import { useEffect, useState } from 'react';
import { useVideoLibrary } from '@/hooks/useVideoLibrary';

interface Video {
  id: string;
  title: string;
  url: string;
  duration: number;
  status: string;
  created_at: string;
}

export function VideoLibrary() {
  const { videos, loading, error, fetchVideos } = useVideoLibrary();

  useEffect(() => {
    fetchVideos();
  }, []);

  if (loading) {
    return (
      <div className="card p-8 text-center">
        <p className="text-slate-400">Loading your videos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card p-8 bg-red-900/20 border-red-800 text-red-300">
        <p>Error loading videos: {error}</p>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="card p-8 text-center space-y-4">
        <p className="text-slate-400">No videos yet</p>
        <p className="text-sm text-slate-500">Create your first video to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-slate-400">
        You have <span className="font-bold text-white">{videos.length}</span> video{videos.length !== 1 ? 's' : ''}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div key={video.id} className="card overflow-hidden hover:border-slate-600 transition-colors">
            {/* Thumbnail */}
            <div className="bg-slate-700 aspect-video flex items-center justify-center">
              <div className="text-center">
                <p className="text-4xl mb-2">🎬</p>
                <p className="text-xs text-slate-500">{video.duration.toFixed(1)}s</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
              <h4 className="font-semibold line-clamp-2">{video.title}</h4>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{new Date(video.created_at).toLocaleDateString()}</span>
                <span className={`px-2 py-1 rounded ${video.status === 'complete' ? 'bg-green-900/30 text-green-300' : 'bg-blue-900/30 text-blue-300'}`}>
                  {video.status === 'complete' ? '✓ Complete' : '⏳ Processing'}
                </span>
              </div>

              <a
                href={video.url}
                className="button-secondary w-full text-center text-sm"
              >
                ⬇️ Download
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
