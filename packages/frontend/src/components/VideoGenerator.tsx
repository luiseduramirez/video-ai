'use client';

import { useState } from 'react';
import { PromptInput } from './VideoGenerator/PromptInput';
import { TemplateSelector } from './VideoGenerator/TemplateSelector';
import { ProgressTracker } from './ProgressTracker/ProgressTracker';
import { VideoResult } from './VideoGenerator/VideoResult';
import { useVideoGeneration } from '@/hooks/useVideoGeneration';

type VideoType = 'explainer' | 'promotional' | 'tutorial';

export function VideoGenerator() {
  const [prompt, setPrompt] = useState('');
  const [videoType, setVideoType] = useState<VideoType>('explainer');
  const [submitted, setSubmitted] = useState(false);

  const { videoId, jobId, status, progress, error, result, generateVideo } = useVideoGeneration();

  const handleSubmit = async () => {
    if (!prompt.trim()) {
      alert('Please enter a video prompt');
      return;
    }

    setSubmitted(true);
    await generateVideo({
      prompt: prompt.trim(),
      videoType,
    });
  };

  if (submitted && jobId) {
    if (status === 'complete' && result) {
      return <VideoResult result={result} onNewVideo={() => setSubmitted(false)} />;
    }

    return (
      <div className="card p-8 space-y-6">
        <h3 className="text-2xl font-bold">Generating Your Video</h3>
        <ProgressTracker progress={progress} status={status} error={error} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Prompt Input */}
      <div className="card p-8 space-y-4">
        <h3 className="text-xl font-bold">Describe Your Video</h3>
        <PromptInput value={prompt} onChange={setPrompt} />
      </div>

      {/* Template Selection */}
      <div className="card p-8 space-y-4">
        <h3 className="text-xl font-bold">Video Type</h3>
        <TemplateSelector value={videoType} onChange={setVideoType} />
      </div>

      {/* Submit Button */}
      <button onClick={handleSubmit} className="button-primary w-full text-lg py-4">
        Generate Video
      </button>

      {/* Info */}
      <div className="bg-blue-900/20 border border-blue-800 rounded-lg p-4 text-sm text-blue-300">
        <p>⏱️ Average generation time: 2-3 minutes</p>
        <p>📊 Uses Claude API for scripts, Piper TTS for voice, and stock footage for visuals</p>
      </div>
    </div>
  );
}
