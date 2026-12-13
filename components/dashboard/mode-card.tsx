'use client';

import { ModeInfo, ModeId } from '@/lib/personas';
import { Check } from 'lucide-react';

export default function ModeCard({
  mode,
  selected,
  onSelect,
}: {
  mode: ModeInfo;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`relative text-left p-4 rounded-2xl border-2 transition-all active:scale-[0.97] ${
        selected
          ? 'border-talk-blue bg-talk-blue-softer shadow-card-hover'
          : 'border-card-border bg-card shadow-card hover:border-subtle'
      }`}
    >
      {selected && (
        <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-talk-blue text-white flex items-center justify-center shadow">
          <Check className="w-3.5 h-3.5" strokeWidth={3} />
        </span>
      )}
      <span className="text-2xl block">{mode.emoji}</span>
      <span className="block font-bold text-[15px] mt-2 text-foreground">
        {mode.title}
      </span>
      <span className="block text-xs text-muted-foreground mt-0.5">
        {mode.subtitle}
      </span>
    </button>
  );
}
