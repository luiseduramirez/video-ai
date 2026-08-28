'use client';

interface ProgressTrackerProps {
  progress: number;
  status: string;
  error?: string;
}

const steps = [
  { id: 1, name: 'Generating Script', threshold: 25 },
  { id: 2, name: 'Creating Voice', threshold: 50 },
  { id: 3, name: 'Gathering Clips', threshold: 75 },
  { id: 4, name: 'Composing Video', threshold: 100 },
];

export function ProgressTracker({ progress, status, error }: ProgressTrackerProps) {
  const currentStep = steps.find((s) => progress < s.threshold) || steps[steps.length - 1];

  if (error) {
    return (
      <div className="bg-red-900/20 border border-red-800 rounded-lg p-4 text-red-300">
        <p className="font-semibold mb-2">❌ Error</p>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Step Indicator */}
      <div className="space-y-3">
        {steps.map((step, index) => {
          const isActive = step.id === currentStep.id;
          const isCompleted = progress > step.threshold - 25;

          return (
            <div key={step.id} className="flex items-center gap-4">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                  isCompleted
                    ? 'bg-green-600 text-white'
                    : isActive
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-700 text-slate-400'
                }`}
              >
                {isCompleted ? '✓' : step.id}
              </div>
              <span
                className={`font-semibold ${
                  isActive
                    ? 'text-white'
                    : isCompleted
                      ? 'text-slate-300'
                      : 'text-slate-500'
                }`}
              >
                {step.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">Overall Progress</span>
          <span className="text-sm font-semibold text-blue-400">{progress}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Status */}
      <p className="text-sm text-slate-400 italic">
        {status === 'processing' ? (
          <>
            ⏳ {currentStep.name}... (this usually takes 2-3 minutes)
          </>
        ) : (
          <>✅ Video generated successfully!</>
        )}
      </p>
    </div>
  );
}
