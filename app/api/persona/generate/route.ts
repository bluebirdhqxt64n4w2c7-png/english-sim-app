import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { mode, situation, speed, local } = await req.json();

    if (!situation || situation.trim().length < 2) {
      return NextResponse.json(
        { error: '상황 설명을 조금 더 구체적으로 입력해 주세요.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY가 .env.local에 설정되지 않았습니다.');
    }

    const speedDesc = speed <= 35 ? '천천히 또박또박(Slow & Clear)' : speed >= 70 ? '원어민 실제 빠른 속도(Fast Native)' : '자연스러운 보통 속도(Natural)';
    const localDesc = local <= 35 ? '표준 영어(Standard)' : local >= 70 ? '현지 슬랭·사투리·강한 지역 억양(Heavy Local Slang & Accent)' : '적당한 현지 뉘앙스(Moderate Local Nuance)';

    const prompt = `
당신은 한국인 영어 학습자를 위한 초개인화 실전 영어 시뮬레이션 설계자입니다.
사용자가 입력한 모드, 구체적 상황, 말하기 속도, 현지 로컬 강도를 분석해 가장 현실적이고 몰입감 높은 원어민 대화 상대(페르소나)와 실전 가이드를 반드시 순수 JSON 형식으로만 생성하세요.

[입력 조건]
- 선택 모드: ${mode}
- 말하기 속도: ${speedDesc} (${speed}/100)
- 현지 로컬 강도: ${localDesc} (${local}/100)
- 사용자 상황 입력: ${situation}

[출력 JSON 스키마 - 반드시 이 키 구조를 지킬 것]
{
  "name": "원어민 이름 (예: Callum, Arthur 등 상황에 어울리는 이름)",
  "role": "직업 및 배경 한 줄 요약 (한국어, 예: 리버풀 출신 미국계 다국적 기업 한국 지사장)",
  "accent": "억양 및 말투 태그 (한국어, 예: 영국 리버풀(Scouse) 억양 · 날카롭고 실용적)",
  "recommendedVoice": "alloy | ash | ballad | coral | echo | sage | shimmer | verse 중 페르소나 성별과 분위기에 가장 잘 어울리는 음성 이름 1개",
  "culturalTips": [
    "이 상황 및 지역에서 한국인이 꼭 알아야 할 문화적 뉘앙스/금기/에티켓 팁 1 (한국어)",
    "현지인들이 자주 쓰는 화법이나 반응 패턴 팁 2 (한국어)",
    "대화를 유리하게 이끌기 위한 실전 행동 팁 3 (한국어)"
  ],
  "missionGoals": [
    "이번 10분 대화에서 달성할 구체적 목표 1 (한국어)",
    "이번 10분 대화에서 달성할 구체적 목표 2 (한국어)"
  ],
  "firstLineEnglish": "AI가 대화를 시작하며 건넬 첫 마디 (영어, 선택된 억양과 로컬 강도 반영)",
  "firstLineKorean": "첫 마디의 자연스러운 한국어 의역",
  "realtimeSystemPrompt": "실시간 음성 API에 주입할 영문 시스템 지시문. AI가 절대 한국어를 쓰지 않고 끝까지 해당 원어민 캐릭터로만 몰입해 연기하도록 지시하며, 억양, 말하기 속도, 대화 주제, 사용자의 목표를 자연스럽게 유도하는 행동 지침을 영어로 상세히 작성할 것."
}
`;

    // Google Gemini 공식 엔드포인트 직접 호출 (AQ. 및 AIza 키 호환)
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.7,
          },
        }),
      }
    );

    const rawData = await response.json();

    if (!response.ok) {
      console.error('Gemini API Raw Error:', JSON.stringify(rawData, null, 2));
      throw new Error(rawData.error?.message || `Gemini API 오류 (${response.status})`);
    }

    const resultText = rawData.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!resultText) throw new Error('Gemini 응답에서 텍스트를 추출하지 못했습니다.');

    const aiPersona = JSON.parse(resultText);

    return NextResponse.json({ aiPersona });
  } catch (error: any) {
    console.error('Persona Generation Error:', error);
    return NextResponse.json(
      { error: error.message || 'AI 파트너를 세팅하는 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}