'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertTriangle, Lightbulb, Bookmark, RotateCcw, Home, TrendingUp } from 'lucide-react';

const STUCK_MOMENTS = [
  {
    before: 'Ah... um... the schedule is... very tight...',
    after: "I understand the urgency — we're targeting the 15th, and I'll confirm today.",
    ko: '일정 압박을 받을 땐 "타겟 날짜 + 확인 약속"으로 답하면 안정적으로 들립니다.',
  },
  {
    before: 'Your... um... your idea is... how to say... not bad?',
    after: "That's an interesting angle. Let me share how we're approaching it.",
    ko: '"not bad"는 미국식으로 무례하게 들릴 수 있어요. 관심 + 내 입장 전환으로 부드럽게.',
  },
];

const CULTURE_TIPS = [
  '텍사스 투자자들은 "y\'all" 같은 지역 표현을 편하게 씁니다. 유행어를 따라하지 말고 미소로 반응하면 충분해요.',
  '농담조 압박에는 정색 대신 "Haha, fair point!"로 받고 한 박자 쉬는 게 협상에서 더 힘이 셉니다.',
];

const REVIEW_SENTENCES = [
  { en: "Let's circle back on that after the demo.", ko: '데모 후에 그 얘기 다시 하자.' },
  { en: "We're ahead of schedule on that front.", ko: '그 부분은 일정보다 앞서가고 있어요.' },
  { en: "I hear you — let's find a middle ground.", ko: '공감해요. 중간 지점을 찾아보죠.' },
];

export default function ReportDemoPage() {
  const router = useRouter();
  const [bookmarked, setBookmarked] = useState<Set<number>>(new Set());

  const toggleBookmark = (i: number) => {
    setBookmarked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-to-br from-talk-blue to-talk-blue-darker text-white">
        <div className="max-w-2xl mx-auto px-5 pt-10 pb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 px-3 py-1.5 rounded-full">
            <TrendingUp className="w-3.5 h-3.5" />
            유창성 점수 78 / 100
          </span>
          <h1 className="text-2xl font-extrabold mt-4 leading-snug">
            수고하셨어요!
            <br />
            오늘의 실전 치트시트
          </h1>
          <p className="text-blue-100 text-sm mt-2 font-medium">
            총 세션 시간 10분 00초 · Austin Tech Investor와의 대화
          </p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-5 pb-32 -mt-6 space-y-5">
        <section className="bg-card rounded-2xl border border-card-border shadow-card p-5 animate-fade-up">
          <h2 className="font-extrabold text-[15px] text-foreground flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            내가 버벅거렸던 순간 &amp; 교정 표현
          </h2>
          <div className="space-y-4">
            {STUCK_MOMENTS.map((m, i) => (
              <div key={i} className="rounded-xl border border-card-border overflow-hidden">
                <div className="bg-red-50 px-4 py-3">
                  <p className="text-[10px] font-extrabold text-red-500 mb-1">말했던 것</p>
                  <p className="text-[13px] text-slate-600 italic">{m.before}</p>
                </div>
                <div className="bg-emerald-50 px-4 py-3 border-t border-white">
                  <p className="text-[10px] font-extrabold text-emerald-600 mb-1">이렇게 말하면</p>
                  <p className="text-[14px] font-bold text-slate-900">{m.after}</p>
                  <p className="text-[12px] text-slate-500 mt-1.5">{m.ko}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-card rounded-2xl border border-card-border shadow-card p-5 animate-fade-up" style={{ animationDelay: '0.08s' }}>
          <h2 className="font-extrabold text-[15px] text-foreground flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            오늘 배운 현지 문화 &amp; 어투 팁
          </h2>
          <div className="space-y-3">
            {CULTURE_TIPS.map((tip, i) => (
              <div key={i} className="bg-amber-50 rounded-xl px-4 py-3.5 text-[13px] leading-relaxed text-slate-700 border border-amber-100">
                {tip}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-card rounded-2xl border border-card-border shadow-card p-5 animate-fade-up" style={{ animationDelay: '0.16s' }}>
          <h2 className="font-extrabold text-[15px] text-foreground mb-4">
            핵심 복습 문장 3선
          </h2>
          <div className="space-y-3">
            {REVIEW_SENTENCES.map((s, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl border border-card-border px-4 py-3.5 hover:border-talk-blue/40 transition-colors">
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-bold text-slate-900">{s.en}</p>
                  <p className="text-[12px] text-slate-500 mt-0.5">{s.ko}</p>
                </div>
                <button
                  onClick={() => toggleBookmark(i)}
                  className={`shrink-0 p-1.5 rounded-lg transition-colors ${
                    bookmarked.has(i)
                      ? 'text-amber-500 bg-amber-50'
                      : 'text-slate-300 hover:text-slate-400'
                  }`}
                >
                  <Bookmark
                    className="w-5 h-5"
                    fill={bookmarked.has(i) ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur border-t border-card-border px-5 py-4">
        <div className="max-w-2xl mx-auto flex gap-3">
          <button
            onClick={() => router.push('/session/demo')}
            className="flex-1 h-13 py-3.5 rounded-xl bg-talk-blue hover:bg-talk-blue-dark text-white font-bold text-[15px] transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <RotateCcw className="w-4 h-4" />
            같은 상황 다시 연습하기
          </button>
          <Link
            href="/dashboard"
            className="flex-1 h-13 py-3.5 rounded-xl bg-muted hover:bg-slate-200 text-slate-700 font-bold text-[15px] transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <Home className="w-4 h-4" />
            홈으로 돌아가기
          </Link>
        </div>
      </footer>
    </div>
  );
}
