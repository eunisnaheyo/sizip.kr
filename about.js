export const ABOUT_WINDOWS = [
  {
    id: 'about-intro',
    kind: 'about-intro',
    title: '소개',
    position: { x: 805, y: 205 },
    width: 500,
  },
  {
    id: 'about-reading',
    kind: 'about-reading',
    title: '소개 → 읽기',
    position: { x: 455, y: 115 },
    width: 560,
  },
];

export const ABOUT_INTRO_PARAGRAPHS = [
  'sizip.kr은 시 전문을 모으는 저장소보다, 한 권의 시집에서 시작된 읽기의 방식과 경로를 모으는 장소입니다.',
  '판본과 배열, 비평과 개인적인 감상, 서로 다른 독자의 질문을 나란히 두고 하나의 읽기가 다른 읽기로 이어지는 과정을 기록합니다.',
];

export const CONTACT_EMAIL = 'nupoetica@gmail.com';

export const CONTACT_WINDOWS = [
  {
    id: 'contact-intro',
    kind: 'contact-intro',
    title: '연락처',
    position: { x: 720, y: 260 },
    width: 460,
  },
  {
    id: 'contact-email',
    kind: 'contact-email',
    title: '연락처 → 이메일',
    position: { x: 500, y: 390 },
    width: 460,
  },
];

export const CONTACT_INTRO = '시집과 시 읽기에 관한 제안과 문의를 받습니다.';

export const ABOUT_READING_STATEMENTS = [
  {
    id: 'answer',
    statement: '읽기는 하나의 정답을 복원하는 일이 아니다.',
  },
  {
    id: 'book',
    statement: '시는 시집 안에서 다시 읽힌다.',
    detail: '한 편의 시가 어느 시집의 어느 자리에 놓였는지 함께 살핀다. 앞뒤 시와 목차, 반복되는 형식은 또 하나의 문맥이 된다.',
  },
  {
    id: 'matter',
    statement: '판본과 배열과 물성도 읽기의 일부다.',
    detail: '같은 시집도 판본에 따라 표지와 차례, 페이지와 주변 정보가 달라진다. sizip.kr은 그 차이를 작품 바깥의 장식으로만 다루지 않는다.',
  },
  {
    id: 'research',
    statement: '개인적인 감상과 연구는 서로 배제되지 않는다.',
    detail: '감각과 기억에서 시작한 독해도 출처와 근거를 만나 더 멀리 갈 수 있다. 연구 역시 한 사람의 구체적인 읽기에서 다시 움직인다.',
  },
  {
    id: 'connection',
    statement: '모든 읽기는 다른 읽기와 연결될 수 있다.',
  },
];

export function toggleReadingStatement(currentId, nextId) {
  return currentId === nextId ? null : nextId;
}
