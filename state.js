const SHARED_RIGHTS = {
  fullText: false,
  label: '서지·비평 중심',
  note: '시 전문은 싣지 않습니다. 작품 인용이 필요한 경우에는 비평 목적에 필요한 짧은 범위, 출처, 판본과 면수를 함께 확인합니다.',
};

export const BOOKS = [
  {
    id: 'six-tree',
    shortTitle: '6은 나무',
    title: '6은 나무 7은 돌고래',
    author: '박상순',
    year: 1993,
    publisher: '민음사',
    edition: '국내 초판 1쇄',
    series: '민음의 시 55',
    pages: '109쪽',
    format: '128 × 212mm',
    isbn: '9788937405570',
    color: '#85ff36',
    cover: 'https://image.aladin.co.kr/product/27704/68/cover500/scm308212307150.jpg',
    coverSource: 'https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=277046804',
    status: '판권면 확인 권장',
    lede: '숫자와 사물이 서로의 자리를 바꾸기 시작한 첫 번째 책.',
    editorial: '이 시집을 단지 “난해한 1990년대 실험시”라고 부르면, 변형이 무엇을 남기는지 놓치기 쉽다. 송종원은 박상순의 변형과 연상 뒤에서 이별·부재·기다림의 서정적 운동을 다시 읽는다. 김선우의 연구를 함께 놓으면 나무와 꽃 같은 식물 표상, 검정과 구멍 같은 틈, 반복되는 말의 형식이 하나의 고정된 뜻을 설명하기보다 주체가 세계와 어긋나는 장면을 여러 번 만들어낸다는 점이 보인다. 첫 책은 그래서 해독해야 할 암호라기보다, 사물의 이름과 순서가 흔들릴 때 어떤 감각이 새로 생기는지 시험하는 장소에 가깝다.',
    prompts: [
      '숫자가 수량이 아니라 이름처럼 쓰이는 순간을 표시해본다.',
      '나무·꽃·숲이 자연의 배경이 아니라 다른 존재 방식이 되는 장면을 찾는다.',
      '같은 말이 돌아올 때 뜻보다 간격과 리듬이 어떻게 바뀌는지 듣는다.',
    ],
    threads: ['숫자의 문법', '식물 표상', '반복과 소외'],
    editionNote: '온라인 서지는 발행일과 쪽수를 서로 다르게 기록한다. 이 시제품은 1993년 초판을 기준으로 하며, 최종 기록은 실물 판권면과 대조한다.',
    sources: [
      {
        author: '김선우',
        title: '박상순 시의 동시대성과 식물 표상',
        publication: '국어문학 85, 2024',
        url: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12421028',
      },
      {
        author: '김선우',
        title: '박상순 시의 ‘소외’ 양상 연구',
        publication: '한국학연구 80, 2022',
        url: 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002823054',
      },
      {
        author: '송종원',
        title: '박상순 시 읽기의 몇 가지 키워드',
        publication: '픽션과 논픽션 1(1), 2023',
        url: 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART003038515',
      },
    ],
    rights: SHARED_RIGHTS,
  },
  {
    id: 'marana',
    shortTitle: '마라나',
    title: '마라나, 포르노 만화의 여주인공',
    author: '박상순',
    year: 1996,
    publisher: '세계사',
    edition: '국내 초판',
    series: '세계사 시인선 65',
    pages: '118쪽',
    format: '128 × 188mm',
    isbn: '9788933810651',
    color: '#ff5c35',
    cover: 'https://image.aladin.co.kr/product/28544/21/cover500/scm8339833240790.jpg',
    coverSource: 'https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=285442129',
    status: '발행일 대조 필요',
    lede: '이름, 몸, 화면이 서로를 밀어내며 만들어내는 두 번째 장면.',
    editorial: '첫 시집에서 시작된 변형은 이 책에서 인물의 이름과 몸, 이미지가 서로를 안정적으로 지시하지 못하는 상태로 넓어진다. 김선우는 초기 두 시집에서 검정, 웅덩이, 구멍과 같은 이미지가 상징으로 완전히 봉합되지 않는 틈을 만든다고 본다. 반복 연구의 관점에서는 되돌아오는 단어와 문형이 동일한 의미를 강화하기보다 ‘나’가 자기 자리에서 계속 미끄러지는 과정을 드러낸다. 이때 제목 속 인물을 하나의 캐릭터 설명으로 고정하기보다, 말과 이미지가 누군가를 만들어냈다가 곧 해체하는 방식 자체를 살펴보는 편이 생산적이다.',
    prompts: [
      '인물의 이름이 한 사람을 지시하는지, 장면을 전환하는 신호인지 나누어 본다.',
      '검정·웅덩이·구멍처럼 장면을 닫지 않고 벌리는 이미지를 이어 본다.',
      '반복될수록 화자의 위치가 선명해지는지 오히려 흔들리는지 기록한다.',
    ],
    threads: ['이름과 인물', '검정과 구멍', '해체되는 화면'],
    editionNote: '알라딘과 예스24가 발행일과 쪽수를 다르게 기록한다. 현재는 알라딘의 118쪽 정보를 표시하지만, 실물 판권면 확보 뒤 확정해야 한다.',
    sources: [
      {
        author: '김선우',
        title: '박상순 초기 시집에 나타난 ‘실재’ 양상 연구',
        publication: '한국문예창작 21(2), 2022',
        url: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11257472',
      },
      {
        author: '김선우',
        title: '박상순 시의 ‘소외’ 양상 연구',
        publication: '한국학연구 80, 2022',
        url: 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002823054',
      },
      {
        author: '이기주',
        title: '박상순 시에 나타난 영화 이미지 연구',
        publication: '한민족문화연구 73, 2021',
        url: 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002699437',
      },
    ],
    rights: SHARED_RIGHTS,
  },
  {
    id: 'sad-potato',
    shortTitle: '슬픈 감자',
    title: '슬픈 감자 200그램',
    author: '박상순',
    year: 2017,
    publisher: '난다',
    edition: '국내 초판',
    series: '박상순 시집',
    pages: '128쪽',
    format: '132 × 205mm',
    isbn: '9791195907793',
    color: '#9a8cff',
    cover: 'https://image.aladin.co.kr/product/10137/87/cover500/k322536478_1.jpg',
    coverSource: 'https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=101378742',
    status: '서지 확인',
    lede: '무게를 가진 사물과 오래된 부재가 한 문장 안에 놓이는 책.',
    editorial: '1990년대의 두 시집에서 멀리 떨어져 출간되었지만, 이 책을 완전히 새로운 출발로만 읽을 필요는 없다. 송종원이 제안하듯 박상순의 시에 반복해서 나타나는 시간 표지와 부재한 대상을 향한 움직임을 따라가면, 변형과 결합의 방식 안에 지속되는 서정의 계보가 보인다. 제목의 ‘200그램’은 사물을 정확하게 재는 단위처럼 보이면서도 슬픔이라는 측정할 수 없는 상태와 결합한다. 독자는 기묘한 조합의 의미를 즉시 번역하기보다, 계량 가능한 말과 계량할 수 없는 감정이 한 표면에서 어떻게 서로를 바꾸는지 관찰할 수 있다.',
    prompts: [
      '숫자와 단위가 사물을 정확히 하는지, 오히려 낯설게 하는지 비교한다.',
      '초기 두 시집에서 되돌아온 사물·색·움직임을 하나씩 연결한다.',
      '시간을 가리키는 말이 부재한 대상을 가까이하는지 멀리 보내는지 살핀다.',
    ],
    threads: ['무게와 감정', '돌아온 사물', '시간과 부재'],
    editionNote: '초판 출판사는 민음사가 아니라 난다이다. 온라인 서지를 바탕으로 기록했으며, 소장본을 확보하면 판권면과 판형을 다시 대조한다.',
    sources: [
      {
        author: '송종원',
        title: '박상순 시 읽기의 몇 가지 키워드',
        publication: '픽션과 논픽션 1(1), 2023',
        url: 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART003038515',
      },
      {
        author: '김선우',
        title: '박상순 시의 ‘소외’ 양상 연구',
        publication: '한국학연구 80, 2022',
        url: 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002823054',
      },
    ],
    rights: SHARED_RIGHTS,
  },
];

export const TIMELINE = [
  { year: 1993, title: '6은 나무 7은 돌고래', status: 'core', bookId: 'six-tree' },
  { year: 1996, title: '마라나, 포르노 만화의 여주인공', status: 'core', bookId: 'marana' },
  { year: 2004, title: 'Love Adagio', status: 'queue' },
  { year: 2017, title: '슬픈 감자 200그램', status: 'core', bookId: 'sad-potato' },
  { year: 2018, title: '밤이, 밤이, 밤이', status: 'queue' },
];

export function getBook(bookId) {
  return BOOKS.find((book) => book.id === bookId) ?? BOOKS[0];
}

export function getMenuBookTitle(bookId, kind = 'cover') {
  const title = getBook(bookId).title;
  return kind === 'note' ? `${title} / 노트` : title;
}

export function getWindowBookTitle(bookId, kind = 'cover') {
  const book = getBook(bookId);
  if (kind === 'cover') return `${book.year} → ${book.title}`;
  const section = {
    bibliography: '서지',
    note: '편집 노트',
    tool: '읽기 도구',
    sources: '연구 근거',
    rights: '권리',
  }[kind];
  return `${book.title} → ${section}`;
}

export function getReadingPrompt(bookId, index = 0) {
  const prompts = getBook(bookId).prompts;
  const promptIndex = Math.abs(Number(index) || 0) % prompts.length;
  return prompts[promptIndex];
}
