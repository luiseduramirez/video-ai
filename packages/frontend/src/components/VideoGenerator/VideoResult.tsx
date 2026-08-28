'use client';

interface VideoResultProps {
  result: {
    videoId: string;
    videoUrl: string;
    duration: number;
  };
  onNewVideo: () => void;
}

export function VideoResult({ result, onNewVideo }: VideoResultProps) {
  return (
    <div className="card p-8 space-y-6">
      <h3 className="text-2xl font-bold gradient-text">Your Video is Ready! 🎉</h3>

      {/* Video Player */}
      <div className="bg-black rounded-lg overflow-hidden aspect-video flex items-center justify-center">
        <div className="text-center text-slate-400">
          <p className="text-lg mb-4">🎬 Video Preview</p>
          <p className="text-sm mb-4">Duration: {result.duration.toFixed(1)} seconds</p>
          <p className="text-xs text-slate-500">Video ID: {result.videoId}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 flex-wrap">
        <a href={result.videoUrl} className="button-primary flex-1 text-center">
          ⬇️ Download Video
        </a>
        <button onClick={onNewVideo} className="button-secondary flex-1">
          ➕ Create Another
        </button>
      </div>

      {/* Info */}
      <div className="bg-slate-700/50 rounded-lg p-4 space-y-2 text-sm text-slate-300">
        <p>✅ Your video has been generated and is ready to use</p>
        <p>📥 Download as MP4 to use in your projects</p>
        <p>🎨 In Phase 2, you'll be able to edit and regenerate specific scenes</p>
      </div>
    </div>
  );
}
