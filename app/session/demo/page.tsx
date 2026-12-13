'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Mic, MicOff, Phone, ChevronDown, ChevronUp, Send } from 'lucide-react';
import AudioVisualizer from '@/components/session/audio-visualizer';
import SosOverlay, { SosCoachingData } from '@/components/session/sos-overlay';

interface MessageLine {
  speaker: 'ai' | 'user';
  text: string;
}

export default function SessionDemoPage() {
  const router = useRouter();
  const [persona, setPersona] = useState<any>(null);
  const [messages, setMessages] = useState<MessageLine[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [micOn, setMicOn] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [micError, setMicError] = useState('');
  const [manualInput, setManualInput] = useState('');
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [showTranscript, setShowTranscript] = useState(true);

  const [sosOpen, setSosOpen] = useState(false);
  const [sosLoading, setSosLoading] = useState(false);
  const [sosData, setSosData] = useState<SosCoachingData | null>(null);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const recognitionRef = useRef<any>(null);
  const messagesRef = useRef<MessageLine[]>([]);
  const sosOpenRef = useRef(false);
  const isThinkingRef = useRef(false);
  const aiSpeakingRef = useRef(false);

  messagesRef.current = messages;
  sosOpenRef.current = sosOpen;
  isThinkingRef.current = isThinking;
  aiSpeakingRef.current = aiSpeaking;

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.abort();
    } catch {
      // ignore
    }
    recognitionRef.current = null;
    setMicOn(false);
    setInterimText('');
  }, []);

  // 모바일 안정화 음성 인식 (STT) 시작 함수
  const startListening = useCallback((onFinalSpeech: (text: string) => void) => {
    if (typeof window === 'undefined') return;
    if (sosOpenRef.current || isThinkingRef.current || aiSpeakingRef.current) return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMicError('이 브라우저는 음성 인식을 지원하지 않습니다. 크롬(Chrome)을 이용해 주세요.');
      return;
    }

    try {
      recognitionRef.current?.abort();
    } catch {
      // ignore
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    let capturedFinal = '';
    let latestInterim = '';

    recognition.onstart = () => {
      setMicOn(true);
      setMicError('');
      setInterimText('');
    };

    recognition.onresult = (event: any) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          capturedFinal += transcript + ' ';
        } else {
          interim += transcript;
        }
      }
      latestInterim = interim;
      setInterimText((capturedFinal + interim).trim());
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'not-allowed') {
        setMicError('마이크 권한이 차단되었습니다. 브라우저 주소창 왼쪽 자물쇠 아이콘에서 마이크를 허용해 주세요.');
        setMicOn(false);
      } else if (event.error === 'no-speech') {
        // 모바일에서 침묵으로 끊길 경우 조용히 대기 상태로 전환
        setMicOn(false);
      } else if (event.error !== 'aborted') {
        setMicError(`음성 인식 오류 (${event.error}) - 마이크 버튼을 다시 눌러주세요.`);
        setMicOn(false);
      }
    };

    recognition.onend = () => {
      setMicOn(false);
      const finalSpeech = (capturedFinal || latestInterim).trim();
      setInterimText('');
      if (finalSpeech && !sosOpenRef.current && !isThinkingRef.current) {
        onFinalSpeech(finalSpeech);
      }
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setMicOn(false);
    }
  }, []);

  // 사용자 발화 전송 및 Gemini 응답 받기
  const handleSendUserMessageRef = useRef<(text: string) => void>(() => {});

  // 음성 출력 (TTS) -> 종료 후 400ms 뒤 자동으로 마이크 오픈
  const speakEnglish = useCallback(
    (text: string, accentTag?: string, autoListenAfter = true) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      stopListening();
      window.speechSynthesis.cancel();

      const utter = new SpeechSynthesisUtterance(text);
      const isUK =
        accentTag &&
        (accentTag.includes('영국') ||
          accentTag.includes('리버풀') ||
          accentTag.includes('런던') ||
          accentTag.toLowerCase().includes('uk'));
      utter.lang = isUK ? 'en-GB' : 'en-US';
      utter.rate = 0.98;

      const voices = window.speechSynthesis.getVoices();
      const matchedVoice = voices.find((v) =>
        isUK ? v.lang.includes('en-GB') : v.lang.includes('en-US')
      );
      if (matchedVoice) utter.voice = matchedVoice;

      utter.onstart = () => {
        aiSpeakingRef.current = true;
        setAiSpeaking(true);
      };

      const finishSpeaking = () => {
        aiSpeakingRef.current = false;
        setAiSpeaking(false);
        if (autoListenAfter && !sosOpenRef.current) {
          setTimeout(() => {
            startListening((spoken) => handleSendUserMessageRef.current(spoken));
          }, 450);
        }
      };

      utter.onend = finishSpeaking;
      utter.onerror = finishSpeaking;

      window.speechSynthesis.speak(utter);
    },
    [startListening, stopListening]
  );

  const handleSendUserMessage = useCallback(
    async (userText: string) => {
      const clean = userText.trim();
      if (!clean || isThinkingRef.current) return;

      stopListening();
      const updatedHistory: MessageLine[] = [
        ...messagesRef.current,
        { speaker: 'user', text: clean },
      ];
      setMessages(updatedHistory);
      setInterimText('');
      setManualInput('');
      isThinkingRef.current = true;
      setIsThinking(true);

      try {
        const res = await fetch('/api/session/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            persona,
            messages: updatedHistory,
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.reply) throw new Error(data.error || '응답 오류');

        setMessages((prev) => [...prev, { speaker: 'ai', text: data.reply }]);
        isThinkingRef.current = false;
        setIsThinking(false);
        speakEnglish(data.reply, persona?.accent, true);
      } catch (err) {
        console.error(err);
        isThinkingRef.current = false;
        setIsThinking(false);
      }
    },
    [persona, speakEnglish, stopListening]
  );

  handleSendUserMessageRef.current = handleSendUserMessage;

  // 초기 페르소나 로드 및 AI 첫 마디 실행
  useEffect(() => {
    const saved = sessionStorage.getItem('talkpulse_active_persona');
    let activePersona = {
      name: 'Austin Tech Investor',
      role: '스타트업 시드 투자자',
      accent: '텍사스 억양',
      firstLineEnglish: "Hey, good to meet you! Tell me what you're building.",
    };

    if (saved) {
      try {
        activePersona = JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }

    setPersona(activePersona);
    const openingLine =
      activePersona.firstLineEnglish ||
      (activePersona as any).firstLine ||
      "Hello! It's great to speak with you today. Shall we get started?";

    setMessages([{ speaker: 'ai', text: openingLine }]);

    const timer = setTimeout(() => {
      speakEnglish(openingLine, activePersona.accent, true);
    }, 400);

    return () => {
      clearTimeout(timer);
      stopListening();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speakEnglish, stopListening]);

  // 10분 카운트다운 타이머
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (!sosOpen) {
        setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
      }
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [sosOpen]);

  const toggleMic = () => {
    if (micOn) {
      // 모바일에서 사용자가 말을 마치고 마이크를 눌러 수동 전송할 때도 작동
      try {
        recognitionRef.current?.stop();
      } catch {
        stopListening();
      }
      return;
    }

    window.speechSynthesis?.cancel();
    aiSpeakingRef.current = false;
    setAiSpeaking(false);
    startListening((spoken) => handleSendUserMessage(spoken));
  };

  const handleTriggerSos = async () => {
    window.speechSynthesis?.cancel();
    aiSpeakingRef.current = false;
    setAiSpeaking(false);
    stopListening();

    setSosOpen(true);
    setSosLoading(true);

    try {
      const res = await fetch('/api/session/sos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          persona,
          messages: messagesRef.current,
        }),
      });
      const data = await res.json();
      if (res.ok && data.coaching) {
        setSosData(data.coaching);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSosLoading(false);
    }
  };

  const handleCloseSos = () => {
    setSosOpen(false);
    sosOpenRef.current = false;
    setTimeout(() => {
      startListening((spoken) => handleSendUserMessage(spoken));
    }, 300);
  };

  const handleEndSession = () => {
    window.speechSynthesis?.cancel();
    stopListening();
    sessionStorage.setItem(
      'talkpulse_last_transcript',
      JSON.stringify({ persona, messages: messagesRef.current })
    );
    router.push('/report/demo');
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950 text-white relative overflow-hidden">
      <header className="flex items-center justify-between px-4 pt-5 max-w-2xl mx-auto">
        <div>
          <p className="text-[11px] text-slate-400 font-medium">실전 대화 진행 중</p>
          <p className="font-extrabold text-[15px]">
            {persona?.name || 'AI 파트너'}
            {persona?.accent && (
              <span className="ml-2 text-[11px] font-bold bg-white/10 text-blue-200 px-2 py-0.5 rounded-full align-middle">
                {persona.accent}
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="bg-white/10 backdrop-blur px-3 py-1.5 rounded-full font-bold text-sm tabular-nums">
            {mm}:{ss}
          </div>
          <button
            onClick={handleEndSession}
            className="bg-red-500/90 hover:bg-red-500 px-4 py-1.5 rounded-full text-sm font-bold transition-colors"
          >
            종료
          </button>
        </div>
      </header>

      <main className="flex flex-col items-center justify-center px-6 pt-8 pb-56 max-w-2xl mx-auto">
        <AudioVisualizer active={aiSpeaking || micOn} />

        <p className="mt-6 text-sm text-slate-300 font-medium min-h-[20px] text-center px-2">
          {isThinking
            ? `${persona?.name || '파트너'}가 답변을 생각하고 있어요...`
            : aiSpeaking
            ? `${persona?.name || 'AI 파트너'}가 말하고 있어요...`
            : micOn
            ? `🎙️ 듣는 중: "${interimText || '지금 영어로 말씀해 보세요...'}"`
            : '아래 마이크 버튼을 눌러 영어로 대답해 보세요!'}
        </p>

        {micError && (
          <p className="mt-2 text-xs text-amber-300 bg-amber-950/60 border border-amber-500/30 px-3 py-1.5 rounded-xl text-center max-w-md">
            {micError}
          </p>
        )}

        <button
          onClick={() => setShowTranscript((s) => !s)}
          className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
        >
          실시간 영어 대화록 ({messages.length})
          {showTranscript ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showTranscript && (
          <div className="mt-3 w-full max-w-md rounded-2xl bg-white/5 border border-white/10 backdrop-blur p-4 space-y-3 max-h-52 overflow-y-auto animate-fade-up">
            {messages.map((line, i) => (
              <div
                key={i}
                className={`flex ${line.speaker === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <p
                  className={`max-w-[85%] text-[13px] leading-relaxed px-3.5 py-2 rounded-2xl ${
                    line.speaker === 'user'
                      ? 'bg-talk-blue text-white rounded-br-sm'
                      : 'bg-white/10 text-slate-100 rounded-bl-sm'
                  }`}
                >
                  {line.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 px-6 pb-6 pt-4 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendUserMessage(manualInput);
            }}
            className="w-full max-w-md flex items-center gap-2"
          >
            <input
              type="text"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              placeholder="마이크 대신 영어로 입력해서 테스트하기..."
              disabled={isThinking}
              className="flex-1 h-10 rounded-xl bg-white/10 border border-white/15 px-3.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-talk-blue"
            />
            <button
              type="submit"
              disabled={isThinking || !manualInput.trim()}
              className="h-10 px-3.5 rounded-xl bg-talk-blue hover:bg-talk-blue-dark disabled:opacity-40 text-white flex items-center justify-center transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <button
            onClick={handleTriggerSos}
            className="w-full max-w-md py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-[15px] shadow-sos transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            🆘 막혔어요! 한국어 SOS 코칭
          </button>

          <div className="flex items-center gap-6">
            <button
              onClick={toggleMic}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg active:scale-95 ${
                micOn
                  ? 'bg-emerald-400 text-slate-950 animate-pulse'
                  : 'bg-white text-slate-900'
              }`}
            >
              {micOn ? <Mic className="w-7 h-7" /> : <MicOff className="w-7 h-7" />}
            </button>
            <button
              onClick={handleEndSession}
              className="w-14 h-14 rounded-full bg-red-500 hover:bg-red-400 flex items-center justify-center shadow-lg transition-all active:scale-95"
            >
              <Phone className="w-6 h-6 rotate-[135deg]" />
            </button>
          </div>
        </div>
      </footer>

      {sosOpen && (
        <SosOverlay
          onClose={handleCloseSos}
          data={sosData}
          loading={sosLoading}
        />
      )}
    </div>
  );
}