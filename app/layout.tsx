import './globals.css';
import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import { CreditsProvider } from '@/lib/credits-context';
import { Toaster } from 'sonner';

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'TalkPulse — AI 영어 말하기 시뮬레이터',
  description:
    '실전 상황에서 영어를 말하는 훈련. AI 파트너와의 역할극으로 비즈니스, 여행, 프리토킹을 준비하세요.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className={notoSansKR.className}>
        <CreditsProvider>
          {children}
          <Toaster position="top-center" richColors />
        </CreditsProvider>
      </body>
    </html>
  );
}
