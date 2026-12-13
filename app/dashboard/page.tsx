'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MODES, ModeId, buildPersona, Persona } from '@/lib/personas';
import { useCredits } from '@/lib/credits-context';
import PersonaPreviewModal from '@/components/dashboard/persona-preview-modal';
import ModeCard from '@/components/dashboard/mode-card';
import SpeedSlider from '@/components/dashboard/speed-slider';
import LocalSlider from '@/components/dashboard/local-slider';
import { Plus, Sparkles, Zap, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const { credits } = useCredits();
  const [selectedMode, setSelectedMode] = useState<ModeId>('business');
  const [situation, setSituation] = useState('');
  const [speed, setSpeed] = useState(50);
  const [local, setLocal] = useState(50);
  const [persona, setPersona] = useState<Persona | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const activeMode = MODES.find((m) => m.id === selectedMode)!;

  const handleSetupPartner = async () => {
    const targetSituation = situation.trim() || activeMode.placeholder;
    setIsLoading(true);

    // 기존 UI 타입 구조 호환을 위한 기본 틀 생성
    const basePersona = buildPersona(selectedMode, targetSituation, speed, local);

    try {
      const response = await fetch('/api/persona/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: selectedMode,
          situation: targetSituation,
          speed,
          local,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.aiPersona) {
        throw new Error(data.error || 'AI 파트너 생성에 실패했습니다.');
      }

      const ai = data.aiPersona;

      // 기존 모달 컴포넌트와 완벽히 호환되도록 AI 생성 결과 병합
      const mergedPersona: Persona & Record<string, any> = {
        ...basePersona,
        name: ai.name || basePersona.name,
        partnerName: ai.name || basePersona.name,
        role: ai.role || basePersona.role,
        partnerRole: ai.role || basePersona.role,
        accent: ai.accent || basePersona.accent,
        accentBadge: ai.accent || basePersona.accent,
        culturalTips: ai.culturalTips || (basePersona as any).culturalTips,
        missionGoals: ai.missionGoals || (basePersona as any).missionGoals,
        firstLine: ai.firstLineEnglish || (basePersona as any).firstLine,
        firstLineEnglish: ai.firstLineEnglish || (basePersona as any).firstLine,
        firstLineKorean: ai.firstLineKorean || (basePersona as any).firstLineKorean,
        recommendedVoice: ai.recommendedVoice || 'coral',
        realtimeSystemPrompt: ai.realtimeSystemPrompt || '',
      };

      setPersona(mergedPersona);
    } catch (error) {
      console.error(error);
      // 네트워크 오류 시에도 화면이 멈추지 않도록 기본 페르소나로 폴백
      setPersona(basePersona);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartSession = () => {
    if (persona) {
      sessionStorage.setItem('talkpulse_active_persona', JSON.stringify(persona));
    }
    router.push('/session/demo');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-card-border">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-talk-blue flex items-center justify-center shadow-sm">
              <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-foreground">
              TalkPulse
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/credits"
              className="flex items-center gap-1.5 bg-talk-blue-softer text-talk-blue-dark px-3 py-1.5 rounded-full text-sm font-bold hover:bg-talk-blue-light transition-colors"
            >
              보유 세션: {credits}회
              <span className="w-5 h-5 rounded-full bg-talk-blue text-white flex items-center justify-center">
                <Plus className="w-3.5 h-3.5" strokeWidth={3} />
              </span>
            </Link>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-sm font-bold shadow-sm">
              김
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pb-10 pt-6 space-y-6">
        <section className="animate-fade-up">
          <h1 className="text-2xl font-extrabold text-foreground leading-tight">
            오늘은 어떤 상황에서
            <br />
            영어를 말해볼까요?
          </h1>
          <p className="text-muted-foreground mt-1.5 text-[15px]">
            상황만 알려주시면 AI 파트너가 바로 세팅됩니다.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-bold text-muted-foreground px-1">
            빠른 시작 모드
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {MODES.map((mode) => (
              <ModeCard
                key={mode.id}
                mode={mode}
                selected={selectedMode === mode.id}
                onSelect={() => setSelectedMode(mode.id)}
              />
            ))}
          </div>
        </section>

        <section className="bg-card rounded-2xl border border-card-border shadow-card p-4 space-y-4">
          <label className="block">
            <span className="text-sm font-bold text-foreground">
              원하는 상황을 자유롭게 적어주세요
            </span>
            <textarea
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              placeholder={activeMode.placeholder}
              rows={4}
              disabled={isLoading}
              className="mt-2 w-full rounded-xl border border-card-border bg-background px-4 py-3 text-[15px] leading-relaxed placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-talk-blue focus:border-transparent resize-none transition disabled:opacity-60"
            />
          </label>

          <SpeedSlider value={speed} onChange={setSpeed} />
          <LocalSlider value={local} onChange={setLocal} />

          <button
            onClick={handleSetupPartner}
            disabled={isLoading}
            className="w-full h-14 rounded-xl bg-talk-blue hover:bg-talk-blue-dark active:scale-[0.98] disabled:opacity-70 text-white font-bold text-base shadow-md transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                현지 파트너 섭외 중...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                AI 파트너 세팅하기
              </>
            )}
          </button>
        </section>
      </main>

      {persona && (
        <PersonaPreviewModal
          persona={persona}
          onClose={() => setPersona(null)}
          onStart={handleStartSession}
        />
      )}
    </div>
  );
}