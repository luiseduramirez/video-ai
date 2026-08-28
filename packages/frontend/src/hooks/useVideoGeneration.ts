'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useSocket } from './useSocket';

interface GenerateVideoParams {
  prompt: string;
  videoType: 'explainer' | 'promotional' | 'tutorial';
}

interface VideoResult {
  videoId: string;
  videoUrl: string;
  duration: number;
}

export function useVideoGeneration() {
  const [videoId, setVideoId] = useState<string>('');
  const [jobId, setJobId] = useState<string>('');
  const [status, setStatus] = useState<string>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string>('');
  const [result, setResult] = useState<VideoResult | null>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
  const socket = useSocket();

  const generateVideo = async (params: GenerateVideoParams) => {
    try {
      setStatus('processing');
      setProgress(0);
      setError('');
      setResult(null);

      // Call API to start video generation
      const response = await axios.post(`${apiUrl}/api/videos/generate`, params);
      const { videoId: vId, jobId: jId } = response.data;

      setVideoId(vId);
      setJobId(jId);

      // Listen for progress updates via Socket.io
      if (socket) {
        socket.on(`video:${vId}:progress`, (data) => {
          setProgress(data.progress);
        });

        socket.on(`video:${vId}:complete`, (data) => {
          setProgress(100);
          setStatus('complete');
          setResult({
            videoId: vId,
            videoUrl: data.videoUrl,
            duration: data.duration,
          });
        });

        socket.on(`video:${vId}:error`, (data) => {
          setStatus('error');
          setError(data.message || 'Video generation failed');
        });
      }

      // Fallback: Poll API if Socket.io not available
      let pollingInterval: NodeJS.Timeout;
      const startPolling = () => {
        pollingInterval = setInterval(async () => {
          try {
            const statusResponse = await axios.get(`${apiUrl}/api/videos/${vId}`);
            const videoData = statusResponse.data;

            if (videoData.jobStatus) {
              const progressPercent = videoData.jobStatus.progress || 0;
              setProgress(progressPercent);

              if (videoData.status === 'complete') {
                setStatus('complete');
                setResult({
                  videoId: vId,
                  videoUrl: videoData.url,
                  duration: videoData.duration,
                });
                clearInterval(pollingInterval);
              } else if (videoData.status === 'failed') {
                setStatus('error');
                setError(videoData.jobStatus.error || 'Video generation failed');
                clearInterval(pollingInterval);
              }
            }
          } catch (err) {
            console.error('Polling error:', err);
          }
        }, 2000);
      };

      // Start polling as fallback
      startPolling();

      return vId;
    } catch (err) {
      const errorMessage = axios.isAxiosError(err) ? err.response?.data?.error : 'Failed to generate video';
      setStatus('error');
      setError(errorMessage || 'An error occurred');
    }
  };

  return {
    videoId,
    jobId,
    status,
    progress,
    error,
    result,
    generateVideo,
  };
}
