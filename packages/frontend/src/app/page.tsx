'use client';

import { useState } from 'react';
import { VideoGenerator } from '@/components/VideoGenerator';
import { VideoLibrary } from '@/components/VideoLibrary';

type TabType = 'generator' | 'library';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('generator');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-bold gradient-text">
          AI-Powered Video Generation
        </h2>
        <p className="text-xl text-slate-300">
          Transform your ideas into professional videos in minutes
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-slate-700">
        <button
          onClick={() => setActiveTab('generator')}
          className={`pb-3 font-semibold transition-colors ${
            activeTab === 'generator'
              ? 'border-b-2 border-blue-500 text-blue-400'
              : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          Create New Video
        </button>
        <button
          onClick={() => setActiveTab('library')}
          className={`pb-3 font-semibold transition-colors ${
            activeTab === 'library'
              ? 'border-b-2 border-blue-500 text-blue-400'
              : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          My Videos
        </button>
      </div>

      {/* Tab Content */}
      <div className="min-h-screen">
        {activeTab === 'generator' && <VideoGenerator />}
        {activeTab === 'library' && <VideoLibrary />}
      </div>
    </div>
  );
}
