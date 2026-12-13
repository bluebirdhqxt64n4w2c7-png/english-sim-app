'use client';

import { Persona } from '@/lib/personas';
import { X, Sparkles, MapPin, Volume2, Lightbulb, MessageSquare } from 'lucide-react';

export default function PersonaPreviewModal({
  persona,
  onClose,
  onStart,
}: {
  persona: Persona;
  onClose: () => void;
  onStart: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl bg-card rounded-t-3xl sm:rounded-3xl shadow-2xl animate-slide-up max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 bg-card/95 backdrop-blur px-5 pt-5 pb-3 border-b border-card-border flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-talk-blue bg-talk-blue-softer px-2 py-1 rounded-full">
              <Sparkles className="w-3 h-3" />
              AI 파트너 준비 완료
            </span>
            <h2 className="text-xl font-extrabold mt-2 text-foreground">
              {persona.name} 님이 기다리고 있어요
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">
          <div className="flex items-center gap-4 bg-gradient-to-r from-talk-blue-softer to-white rounded-2xl border border-talk-blue-light/60 p-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-talk-blue to-talk-blue-darker flex items-center justify-center text-white font-extrabold text-xl shrink-0">
              {persona.name[0]}
            </div>
            <div className="min-w-0">
              <p className="font-extrabold text-foreground">{persona.name}</p>
              <p className="text-sm text-muted-foreground truncate">
                {persona.role}
              </p>
              <span className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-talk-blue-dark bg-talk-blue-light px-2 py-0.5 rounded-full">
                <MapPin className="w-3 h-3" />
                {persona.accent}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-card-border p-3">
              <p className="text-[11px] font-bold text-muted-foreground mb-1 flex items-center gap-1">
                <Volume2 className="w-3 h-3" /> 말하기 속도
              </p>
              <p className="text-sm font-bold text-foreground">{persona.speedLabel}</p>
            </div>
            <div className="rounded-xl border border-card-border p-3">
              <p className="text-[11px] font-bold text-muted-foreground mb-1 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> 로컬 강도
              </p>
              <p className="text-sm font-bold text-foreground">{persona.localLabel}</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-foreground mb-2 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              {persona.name} 문화 팁 3가지
            </p>
            <ul className="space-y-2">
              {persona.culturalTips.map((tip, i) => (
                <li
                  key={i}
                  className="flex gap-2.5 bg-muted/60 rounded-xl px-3.5 py-3 text-[13px] leading-relaxed text-slate-700"
                >
                  <span className="font-extrabold text-talk-blue shrink-0">
                    {i + 1}.
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border-2 border-talk-blue/20 bg-talk-blue-softer p-4">
            <p className="text-[11px] font-bold text-talk-blue-dark mb-1.5 flex items-center gap-1">
              <MessageSquare className="w-3 h-3" />
              {persona.name}의 첫 마디
            </p>
            <p className="text-[15px] font-semibold text-foreground leading-relaxed">
              &ldquo;{persona.firstLine}&rdquo;
            </p>
          </div>
        </div>

        <div className="sticky bottom-0 bg-card/95 backdrop-blur px-5 py-4 border-t border-card-border">
          <button
            onClick={onStart}
            className="w-full h-14 rounded-xl bg-talk-blue hover:bg-talk-blue-dark active:scale-[0.98] text-white font-bold text-base shadow-md transition-all"
          >
            10분 실전 대화 시작 (1 크레딧 차감)
          </button>
        </div>
      </div>
    </div>
  );
}
