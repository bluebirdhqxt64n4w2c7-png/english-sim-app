'use client';

import { Turtle, Rabbit } from 'lucide-react';

export default function SpeedSlider({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-foreground">말하기 속도</span>
        <span className="text-xs font-semibold text-talk-blue bg-talk-blue-softer px-2 py-0.5 rounded-full">
          {value < 34
            ? '천천히 또박또박'
            : value < 67
            ? '자연스러운 대화 속도'
            : '원어민 실제 속도'}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <Turtle className="w-4 h-4 text-subtle shrink-0" />
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none bg-slate-200 accent-talk-blue cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-talk-blue
            [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white
            [&::-webkit-slider-thumb]:cursor-grab"
        />
        <Rabbit className="w-4 h-4 text-subtle shrink-0" />
      </div>
      <div className="flex justify-between text-[11px] text-subtle">
        <span>천천히 또박또박</span>
        <span>원어민 실제 속도</span>
      </div>
    </div>
  );
}
