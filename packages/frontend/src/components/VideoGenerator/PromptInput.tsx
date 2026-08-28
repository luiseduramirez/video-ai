'use client';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function PromptInput({ value, onChange }: PromptInputProps) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Example: Create a 60-second explainer video about how to use React hooks. Start with a hook visual, explain useState, useEffect, and custom hooks..."
      className="input-base h-32 resize-none"
    />
  );
}
