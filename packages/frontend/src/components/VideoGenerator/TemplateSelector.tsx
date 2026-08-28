'use client';

type VideoType = 'explainer' | 'promotional' | 'tutorial';

interface TemplateSelectorProps {
  value: VideoType;
  onChange: (type: VideoType) => void;
}

const templates = [
  {
    id: 'explainer' as const,
    label: 'Explainer Video',
    description: 'Educational content explaining concepts or processes',
    icon: '📚',
  },
  {
    id: 'promotional' as const,
    label: 'Promotional Video',
    description: 'Marketing video showcasing products or services',
    icon: '📢',
  },
  {
    id: 'tutorial' as const,
    label: 'Tutorial Video',
    description: 'Step-by-step instructional content',
    icon: '🎓',
  },
];

export function TemplateSelector({ value, onChange }: TemplateSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {templates.map((template) => (
        <button
          key={template.id}
          onClick={() => onChange(template.id)}
          className={`p-4 rounded-lg border-2 transition-all text-left ${
            value === template.id
              ? 'border-blue-500 bg-blue-900/20'
              : 'border-slate-600 hover:border-slate-500 bg-slate-700/20'
          }`}
        >
          <div className="text-3xl mb-2">{template.icon}</div>
          <h4 className="font-semibold text-lg mb-1">{template.label}</h4>
          <p className="text-sm text-slate-400">{template.description}</p>
        </button>
      ))}
    </div>
  );
}
