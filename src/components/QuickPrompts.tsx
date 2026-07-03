"use client";

const PROMPTS = [
  "Two eggs and toast for breakfast",
  "Chicken salad for lunch",
  "Salmon and rice for dinner",
  "Greek yogurt and banana",
];

interface QuickPromptsProps {
  onSelect: (text: string) => void;
  disabled?: boolean;
}

export function QuickPrompts({ onSelect, disabled }: QuickPromptsProps) {
  return (
    <div className="animate-fade-up" style={{ animationDelay: "0.15s" }}>
      <p className="mb-3 text-caption font-semibold" style={{ color: "var(--text-muted)" }}>
        Quick examples
      </p>
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none">
        {PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(prompt)}
            className="chip shrink-0"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
