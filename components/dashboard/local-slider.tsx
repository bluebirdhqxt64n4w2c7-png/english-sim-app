'use client';

import { BookOpen, Languages } from 'lucide-react';

export default function LocalSlider({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-foreground">현지 로컬 강도</span>
        <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
          {value < 34
            ? '표준 영어'
            : value < 67
            ? '가끔 나오는 로컬 표현'
            : '현지 슬랭·사투리 듬뿍'}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <BookOpen className="w-4 h-4 text-subtle shrink-0" />
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none bg-slate-200 accent-amber-500 cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-500
            [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white
            [&::-webkit-slider-thumb]:cursor-grab"
        />
        <Languages className="w-4 h-4 text-subtle shrink-0" />
      </div>
      <div className="flex justify-between text-[11px] text-subtle">
        <span>표준 영어</span>
        <span>현지 슬랭·사투리 듬뿍</span>
      </div>
    </div>
  );
}
