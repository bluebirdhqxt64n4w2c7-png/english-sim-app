export type ModeId = 'business' | 'survival' | 'fandom' | 'casual';

export type ModeInfo = {
  id: ModeId;
  emoji: string;
  title: string;
  subtitle: string;
  placeholder: string;
};

export const MODES: ModeInfo[] = [
  {
    id: 'business',
    emoji: '💼',
    title: '긴급 비즈니스',
    subtitle: '전시회 · 바이어 · 면접',
    placeholder:
      '다음 주 텍사스 오스틴 테크 컨퍼런스에서 현지 투자자와 30초 엘리베이터 피치를 해야 해요',
  },
  {
    id: 'survival',
    emoji: '✈️',
    title: '현지 생존',
    subtitle: '여행 · 유학 · 사투리',
    placeholder:
      '뉴욕 공항에서 항공편이 지연돼서 게이트 직원에게 환불과 대체 항공편을 알아봐야 해요',
  },
  {
    id: 'fandom',
    emoji: '🎬',
    title: '덕질 · 프리토킹',
    subtitle: '영화 · 책 · 취미',
    placeholder:
      '좋아하는 할리우드 영화 팬 이벤트에서 외국인 팬들과 자연스럽게 수다 떨고 싶어요',
  },
  {
    id: 'casual',
    emoji: '☕',
    title: '가벼운 수다',
    subtitle: '일상 워밍업',
    placeholder:
      '카페에서 처음 만난 이웃과 날씨, 주말 계획 이야기로 가볍게 워밍업하고 싶어요',
  },
];

export type Persona = {
  name: string;
  role: string;
  accent: string;
  situationNote: string;
  speedLabel: string;
  localLabel: string;
  culturalTips: string[];
  firstLine: string;
};

export function buildPersona(
  mode: ModeId,
  situation: string,
  speed: number,
  local: number
): Persona {
  const truncated =
    situation.length > 40 ? situation.slice(0, 40) + '…' : situation;

  const speedLabel = speed < 34 ? '천천히 또박또박' : speed < 67 ? '자연스러운 대화 속도' : '원어민 실제 속도';
  const localLabel = local < 34 ? '표준 영어' : local < 67 ? '가끔 나오는 로컬 표현' : '현지 슬랭·사투리 듬뿍';

  const personas: Record<ModeId, Persona> = {
    business: {
      name: 'Marcus',
      role: 'Austin Tech Investor',
      accent: '텍사스 억양',
      situationNote: '',
      speedLabel,
      localLabel,
      culturalTips: [
        '미국 투자자들은 "How are you today?"에 짧게 긍정하고 바로 본론으로 들어가는 걸 편하게 여깁니다.',
        '납기나 숫자를 압박할 때는 정색하기보다 웃으며 "Great question"로 받아치는 것이 여유 있어 보여요.',
        '계약 이야기 중 "Let\'s circle back on that"은 거절이 아니라 나중에 다시 논의하자는 뜻입니다.',
      ],
      firstLine:
        "Hey, good to meet you! I've got about five minutes before my next meeting — tell me what you're building.",
    },
    survival: {
      name: 'Dana',
      role: 'Airline Gate Agent · NYC',
      accent: '뉴욕 억양',
      situationNote: '',
      speedLabel,
      localLabel,
      culturalTips: [
        '공항 직원은 "No worries"라고 말하며 거절할 수 있지만, 정중하게 재요청하면 다른 해결책을 찾아줍니다.',
        '"I totally understand, but..."로 시작하면 상대가 방어적이 되지 않고 협조적으로 전환됩니다.',
        '미국에서는 담당자 이름을 물어 기록으로 남기라고 하면 처리 속도가 빨라집니다.',
      ],
      firstLine:
        "Hi there, next in line! Uh, I'm seeing your flight's delayed — what are you looking to do here?",
    },
    fandom: {
      name: 'Chloe',
      role: 'Fellow Movie Fan · LA Premiere',
      accent: '캘리포니아 억양',
      situationNote: '',
      speedLabel,
      localLabel,
      culturalTips: [
        '"That movie was insane!"처럼 강한 형용사를 쓰면 팬 대화에서 열정의 표시로 받아들여집니다.',
        '미국 팬 문화에서는 스포일러를 물어보기 전에 "No spoilers, but..."라고 먼저 예고하는 예의가 있습니다.',
        '처음 만난 팬과는 "How did you get into this?"로 대화를 여는 게 가장 자연스럽습니다.',
      ],
      firstLine:
        "Oh my god, are you here for the premiere too?! Wait — have you seen the trailer? I have SO many thoughts.",
    },
    casual: {
      name: 'Sam',
      role: 'Friendly Neighbor · Seattle',
      accent: '표준 미국 억양',
      situationNote: '',
      speedLabel,
      localLabel,
      culturalTips: [
        '미국 일상 대화에서 "How are you?"는 진짜 안부가 아니라 인사이므로 "Good, you?"로 짧게 답하면 됩니다.',
        '날씨 얘기는 어색한 침묵을 깨는 국룰입니다. "Crazy weather we\'re having"으로 시작해보세요.',
        '가벼운 대화에서 상대가 "Anyway~"라고 말하면 화제 전환 신호이니 자연스럽게 새 주제로 넘어가세요.',
      ],
      firstLine:
        "Morning! Crazy weather this week, huh? Are you new to the neighborhood? Haven't seen you around.",
    },
  };

  const base = personas[mode];
  return { ...base, speedLabel, localLabel, situationNote: truncated };
}
