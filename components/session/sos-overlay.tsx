'use client';

import { X, Volume2, PauseCircle, Loader2 } from 'lucide-react';

export interface SosCoachingData {
  diagnosis: string;
  responses: {
    label: string;
    en: string;
    ko: string;
  }[];
}

const FALLBACK_SOS: SosCoachingData = {
  diagnosis:
    '잠시 생각이 정리되지 않으셨군요! 완벽한 문장을 만들려 하지 말고, 먼저 맞장구를 치며 시간을 번 뒤 핵심만 짧게 말해보세요.',
  responses: [
    {
      label: '여유 있게 받아치며 시간 벌기',
      en: "That's a great question. Let me put it this way—",
      ko: '좋은 질문이네요. 이렇게 말씀드려 볼게요—',
    },
    {
      label: '핵심부터 직관적으로 말하기',
      en: 'From my experience, the most important thing is...',
      ko: '제 경험상 가장 중요한 점은...',
    },
  ],
};

export default function SosOverlay({
  onClose,
  data,
  loading,
}: {
  onClose: () => void;
  data?: SosCoachingData | null;
  loading?: boolean;
}) {
  const sos = data || FALLBACK_SOS;

  const speakSample = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-in fade-in"
      />

      <div className="relative w-full max-w-2xl bg-white/95 backdrop-blur-xl rounded-t-3xl shadow-2xl animate-slide-up border-t border-white/60 max-h-[90vh] overflow-y-auto text-slate-900">
        <div className="px-5 pt-4 pb-3 flex items-center justify-between sticky top-0 bg-white/85 backdrop-blur rounded-t-3xl z-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-700 bg-amber-100 px-3 py-1.5 rounded-full">
            <PauseCircle className="w-4 h-4" />
            상대방 대화 일시정지됨
          </span>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 pb-6 space-y-5">
          {loading ? (
            <div className="py-14 flex flex-col items-center justify-center text-center space-y-3">
              <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
              <p className="text-sm font-bold text-slate-700">
                방금 대화 맥락을 분석해 맞춤 대응 카드를 만드는 중...
              </p>
            </div>
          ) : (
            <>
              <div className="rounded-2xl bg-slate-900 text-white p-4">
                <p className="text-[11px] font-bold text-amber-300 mb-1.5">
                  🔍 실시간 상황 진단
                </p>
                <p className="text-[14px] leading-relaxed font-medium">
                  {sos.diagnosis}
                </p>
              </div>

              <div className="space-y-3">
                {sos.responses.map((r, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border-2 border-amber-200 bg-amber-50/70 p-4 hover:border-amber-300 transition-colors"
                  >
                    <span className="text-[11px] font-extrabold text-amber-700">
                      {r.label}
                    </span>
                    <div className="flex items-start gap-2.5 mt-2">
                      <button
                        type="button"
                        onClick={() => speakSample(r.en)}
                        title="발음 미리듣기"
                        className="shrink-0 w-8 h-8 rounded-full bg-amber-400 hover:bg-amber-500 text-white flex items-center justify-center transition-colors active:scale-90"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <div className="min-w-0">
                        <p className="text-[15px] font-bold text-slate-900 leading-snug">
                          &ldquo;{r.en}&rdquo;
                        </p>
                        <p className="text-[12px] text-slate-500 mt-1">{r.ko}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <button
            onClick={onClose}
            className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white font-bold text-base transition-all"
          >
            카드 닫고 이어서 말하기
          </button>
        </div>
      </div>
    </div>
  );
}
