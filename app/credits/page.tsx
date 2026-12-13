'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCredits } from '@/lib/credits-context';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Zap,
  Check,
  BadgeCheck,
  CreditCard,
  Wallet,
  Smartphone,
} from 'lucide-react';

const PACKS = [
  {
    id: 'single',
    title: '긴급 1회 패스',
    desc: '10분 × 1회',
    price: '3,900원',
    per: '',
    badge: '',
  },
  {
    id: 'triple',
    title: '실전 대비 3회 팩',
    desc: '10분 × 3회',
    price: '9,900원',
    per: '회당 3,300원',
    badge: '인기',
  },
  {
    id: 'quintuple',
    title: '출장/연수 집중 5회 팩',
    desc: '10분 × 5회',
    price: '14,900원',
    per: '회당 2,980원',
    badge: '최고급 억양 모델 포함',
  },
];

const METHODS = [
  { id: 'toss', label: '토스페이', icon: Wallet },
  { id: 'kakao', label: '카카오페이', icon: Smartphone },
  { id: 'card', label: '신용/체크카드', icon: CreditCard },
];

export default function CreditsPage() {
  const { credits, addCredits } = useCredits();
  const [selectedPack, setSelectedPack] = useState('triple');
  const [selectedMethod, setSelectedMethod] = useState('toss');

  const handlePay = () => {
    const pack = PACKS.find((p) => p.id === selectedPack)!;
    const n = pack.id === 'single' ? 1 : pack.id === 'triple' ? 3 : 5;
    addCredits(n);
    toast.success(`${pack.title} 결제 완료! 세션 ${n}회가 충전되었어요.`, {
      description: `보유 세션: ${credits + n}회`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-card-border">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center gap-3">
          <Link
            href="/dashboard"
            className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </Link>
          <span className="font-extrabold text-lg">세션 충전</span>
          <span className="ml-auto text-sm font-bold text-talk-blue bg-talk-blue-softer px-3 py-1.5 rounded-full">
            보유 세션: {credits}회
          </span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-5 pb-32 pt-8 space-y-6">
        <section className="animate-fade-up">
          <h1 className="text-2xl font-extrabold text-foreground leading-snug">
            구독 약정 없이,
            <br />
            필요할 때만 충전해서 쓰세요
          </h1>
          <p className="text-muted-foreground text-[15px] mt-2">
            10분 실전 대화 1회 = 세션 1크레딧
          </p>
        </section>

        <section className="space-y-3">
          {PACKS.map((pack) => (
            <button
              key={pack.id}
              onClick={() => setSelectedPack(pack.id)}
              className={`relative w-full text-left p-5 rounded-2xl border-2 transition-all active:scale-[0.99] ${
                selectedPack === pack.id
                  ? 'border-talk-blue bg-talk-blue-softer shadow-card-hover'
                  : 'border-card-border bg-card shadow-card hover:border-subtle'
              }`}
            >
              {pack.badge && (
                <span
                  className={`absolute -top-2.5 right-4 text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                    pack.badge === '인기'
                      ? 'bg-talk-blue text-white'
                      : 'bg-amber-400 text-slate-900'
                  }`}
                >
                  {pack.badge}
                </span>
              )}
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-extrabold text-foreground">{pack.title}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{pack.desc}</p>
                  {pack.per && (
                    <p className="text-xs font-semibold text-emerald-600 mt-1">
                      {pack.per}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="font-extrabold text-lg text-foreground">
                    {pack.price}
                  </span>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                      selectedPack === pack.id
                        ? 'bg-talk-blue border-talk-blue text-white'
                        : 'border-slate-300 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-bold text-muted-foreground px-1">결제 수단</h2>
          <div className="grid grid-cols-3 gap-2.5">
            {METHODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMethod(m.id)}
                className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all active:scale-[0.97] ${
                  selectedMethod === m.id
                    ? 'border-talk-blue bg-talk-blue-softer text-talk-blue-dark'
                    : 'border-card-border bg-card text-muted-foreground hover:border-subtle'
                }`}
              >
                <m.icon className="w-5 h-5" />
                <span className="text-xs font-bold">{m.label}</span>
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur border-t border-card-border px-5 py-4">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={handlePay}
            className="w-full h-14 rounded-xl bg-talk-blue hover:bg-talk-blue-dark active:scale-[0.98] text-white font-bold text-base shadow-md transition-all flex items-center justify-center gap-2"
          >
            <BadgeCheck className="w-5 h-5" />
            결제하기 (테스트)
          </button>
          <p className="text-center text-[11px] text-subtle mt-2">
            실제 결제가 일어나지 않는 테스트 화면입니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
