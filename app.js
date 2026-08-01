import {
  BOOKS,
  TIMELINE,
  getBook,
  getMenuBookTitle,
  getWindowBookTitle,
} from './state.js?v=20260801-11';
import {
  ABOUT_INTRO_PARAGRAPHS,
  ABOUT_READING_STATEMENTS,
  ABOUT_WINDOWS,
  CONTACT_EMAIL,
  CONTACT_INTRO,
  CONTACT_WINDOWS,
  toggleReadingStatement,
} from './about.js?v=20260801-11';
import {
  DEFAULT_WINDOWS,
  bringToFront,
  closeWindow,
  constrainWindowPosition,
  createWorkspace,
  moveWindow,
  nextHouseTone,
  openWindow,
  pickRandomBookId,
  randomWindowPosition,
  resetWorkspace,
  toggleWindow,
  toggleWindowGroup,
  toggleWindowPresence,
  windowsByLayer,
} from './workspace.js?v=20260801-11';

const signboardLayer = document.querySelector('#signboard-layer');
const windowLayer = document.querySelector('#window-layer');
const bookMenu = document.querySelector('#book-menu');
const researchMenu = document.querySelector('#research-menu');
const queueMenu = document.querySelector('#queue-menu');
const activityLog = document.querySelector('#activity-log');
const aboutMenu = document.querySelector('#about-menu');
const aboutIntroButton = document.querySelector('[data-open-about="intro"]');
const contactButton = document.querySelector('[data-open-about="contact"]');

const HOUSE_TONE_STORAGE_KEY = 'sizip-house-tone';
let previousHouseTone = null;
try {
  previousHouseTone = window.localStorage.getItem(HOUSE_TONE_STORAGE_KEY);
} catch {
  // Restricted storage uses the documented yellow fallback.
}
const houseAppearance = {
  tone: nextHouseTone(previousHouseTone),
  position: randomWindowPosition({
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    windowWidth: 420,
    seedX: Math.random(),
    seedY: Math.random(),
  }),
};
try {
  window.localStorage.setItem(HOUSE_TONE_STORAGE_KEY, houseAppearance.tone);
} catch {
  // The current page still renders even when persistence is unavailable.
}

let workspace = createWorkspace(houseAppearance);
let logEntries = [{ time: timeLabel(), message: '연구 책상을 열었습니다.' }];
let dragSession = null;
let openReadingStatementId = null;

function timeLabel() {
  return new Intl.DateTimeFormat('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

function addLog(message) {
  logEntries = [{ time: timeLabel(), message }, ...logEntries].slice(0, 12);
  renderLog();
}

function el(tagName, className, text) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function descriptorFor(kind, bookId) {
  const book = getBook(bookId);
  const index = BOOKS.findIndex(({ id }) => id === book.id);
  const coverDefault = DEFAULT_WINDOWS.find(({ id }) => id === `cover-${book.id}`);
  const layout = {
    cover: {
      id: `cover-${book.id}`,
      title: getWindowBookTitle(book.id, 'cover'),
      position: coverDefault?.position ?? { x: 330 + index * 230, y: 160 + index * 80 },
      width: coverDefault?.width ?? 270,
    },
    bibliography: {
      id: `bibliography-${book.id}`,
      title: getWindowBookTitle(book.id, 'bibliography'),
      position: { x: 520 + index * 58, y: 105 + index * 46 },
      width: 420,
    },
    note: {
      id: `note-${book.id}`,
      title: getWindowBookTitle(book.id, 'note'),
      position: { x: 650 + index * 48, y: 210 + index * 42 },
      width: 540,
    },
    tool: {
      id: `tool-${book.id}`,
      title: getWindowBookTitle(book.id, 'tool'),
      position: { x: 745 + index * 38, y: 325 + index * 34 },
      width: 450,
    },
    sources: {
      id: `sources-${book.id}`,
      title: getWindowBookTitle(book.id, 'sources'),
      position: { x: 815 + index * 34, y: 145 + index * 52 },
      width: 500,
    },
    rights: {
      id: `rights-${book.id}`,
      title: getWindowBookTitle(book.id, 'rights'),
      position: { x: 870, y: 470 },
      width: 430,
    },
  }[kind];

  return { ...layout, kind, bookId: book.id, minimized: false };
}

function withRandomPosition(descriptor) {
  return {
    ...descriptor,
    position: randomWindowPosition({
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      windowWidth: descriptor.width,
      seedX: Math.random(),
      seedY: Math.random(),
    }),
  };
}

function topWindowId() {
  return workspace.windows.reduce((top, current) => (
    !top || current.z > top.z ? current : top
  ), null)?.id;
}

function updateActiveWindows() {
  const activeId = topWindowId();
  document.querySelectorAll('.research-window').forEach((windowNode) => {
    windowNode.dataset.active = String(windowNode.dataset.windowId === activeId);
  });
}

function createWindowButton(action, label, symbol) {
  const button = el('button', 'window-control', symbol);
  button.type = 'button';
  button.dataset.windowAction = action;
  button.setAttribute('aria-label', label);
  return button;
}

function createOpenButton(kind, bookId, label) {
  const button = el('button', 'text-link', `${label} ↗`);
  button.type = 'button';
  button.dataset.openKind = kind;
  button.dataset.bookId = bookId;
  return button;
}

function createHomeContent() {
  const wrap = el('div', 'home-content');
  wrap.append(
    el('strong', 'home-wordmark', 'sizip.kr'),
    el('p', 'home-tagline', '시집에서 시작하는 읽기의 집'),
  );
  return wrap;
}

function createAboutIntroContent() {
  const wrap = el('div', 'about-intro-content prose-content');
  wrap.append(
    el('p', 'window-kicker', '시집에서 시작하는 읽기의 집'),
    el('h2', '', 'sizip.kr'),
    ...ABOUT_INTRO_PARAGRAPHS.map((paragraph) => el('p', '', paragraph)),
  );
  return wrap;
}

function createAboutReadingContent() {
  const wrap = el('div', 'about-reading-content');
  const list = el('div', 'reading-statements');

  ABOUT_READING_STATEMENTS.forEach((item) => {
    const row = el('section', 'reading-statement-row');
    if (!item.detail) {
      row.append(el('p', 'reading-statement reading-statement--plain', item.statement));
      list.append(row);
      return;
    }

    const isOpen = openReadingStatementId === item.id;
    const detailId = `reading-detail-${item.id}`;
    const button = el('button', 'reading-statement');
    button.type = 'button';
    button.dataset.readingStatement = item.id;
    button.setAttribute('aria-expanded', String(isOpen));
    button.setAttribute('aria-controls', detailId);
    button.append(
      el('span', 'reading-statement-text', item.statement),
      el('span', 'reading-statement-symbol', isOpen ? '−' : '+'),
    );

    const detail = el('div', 'reading-statement-detail', item.detail);
    detail.id = detailId;
    detail.hidden = !isOpen;
    row.append(button, detail);
    list.append(row);
  });

  wrap.append(list);
  return wrap;
}

function createContactIntroContent() {
  return el('div', 'contact-content', CONTACT_INTRO);
}

function createContactEmailContent() {
  const wrap = el('div', 'contact-content contact-email-content');
  const link = el('a', 'contact-email-link', CONTACT_EMAIL);
  link.href = `mailto:${CONTACT_EMAIL}`;
  wrap.append(el('p', '', '이메일'), link);
  return wrap;
}

function createCoverContent(book) {
  const figure = el('figure', 'cover-figure');
  const frame = el('div', 'cover-frame');
  frame.style.setProperty('--fallback-color', book.color);

  const fallback = el('div', 'cover-fallback');
  fallback.append(
    el('span', '', book.author),
    el('strong', '', book.title),
    el('span', '', `${book.publisher} · ${book.year}`),
  );

  const image = new Image();
  image.className = 'cover-image';
  image.src = book.cover;
  image.alt = `${book.title} 초판 표지 참고 이미지`;
  image.referrerPolicy = 'no-referrer';
  image.decoding = 'async';
  image.addEventListener('error', () => image.remove(), { once: true });
  frame.append(fallback, image);

  const caption = el('figcaption');
  caption.append(
    el('strong', '', book.title),
    el('span', '', `${book.author} · ${book.publisher} · ${book.year}`),
  );

  const links = el('div', 'window-links');
  links.append(
    createOpenButton('bibliography', book.id, '서지'),
    createOpenButton('note', book.id, '편집 노트'),
    createOpenButton('tool', book.id, '읽기 도구'),
    createOpenButton('sources', book.id, '연구 근거'),
  );
  figure.append(frame, caption, links);
  return figure;
}

function createBibliographyContent(book) {
  const wrap = el('div', 'prose-content');
  const title = el('h2', '', book.title);
  const list = el('dl', 'bibliography-list');
  [
    ['저자', book.author],
    ['발행', `${book.publisher}, ${book.year}`],
    ['판본', book.edition],
    ['총서', book.series],
    ['물성', `${book.pages} / ${book.format}`],
    ['ISBN', book.isbn],
  ].forEach(([term, value]) => {
    list.append(el('dt', '', term), el('dd', '', value));
  });
  const note = el('p', 'window-note', book.editionNote);
  const rightsButton = createOpenButton('rights', book.id, '권리 상태');
  wrap.append(title, list, note, rightsButton);
  return wrap;
}

function createNoteContent(book) {
  const wrap = el('div', 'prose-content');
  wrap.append(
    el('p', 'window-kicker', '편집 노트 / 연구에서 시작한 읽기'),
    el('h2', '', book.title),
    el('p', 'window-lede', book.lede),
    el('p', '', book.editorial),
  );
  const tags = el('ul', 'tag-list');
  book.threads.forEach((thread) => tags.append(el('li', '', thread)));
  wrap.append(tags);
  return wrap;
}

function createToolContent(book) {
  const wrap = el('div', 'prose-content tool-content');
  wrap.append(
    el('p', 'window-kicker', '읽기 도구 / 종이 시집으로 돌아가기'),
    el('h2', '', book.shortTitle),
  );
  const list = el('ol', 'prompt-list');
  book.prompts.forEach((prompt) => list.append(el('li', '', prompt)));
  wrap.append(list);
  return wrap;
}

function createSourcesContent(book) {
  const wrap = el('div', 'prose-content');
  wrap.append(
    el('p', 'window-kicker', '연구 근거 / 새 창에서 원문 정보 열기'),
    el('h2', '', book.shortTitle),
  );
  const list = el('ol', 'source-list');
  book.sources.forEach((source) => {
    const link = el('a', 'source-link');
    link.href = source.url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.append(
      el('span', 'source-author', source.author),
      el('cite', '', source.title),
      el('span', 'source-publication', source.publication),
    );
    const item = el('li');
    item.append(link);
    list.append(item);
  });
  wrap.append(list);
  return wrap;
}

function createRightsContent(book) {
  const wrap = el('div', 'prose-content rights-content');
  wrap.append(
    el('p', 'window-kicker', `권리 상태 / ${book.rights.label}`),
    el('h2', '', book.shortTitle),
    el('p', '', book.rights.note),
    el('p', 'window-note', '표지 이미지는 알라딘 수록본을 로컬 시제품에서 참고합니다. 공개 전에는 출판사 또는 이미지 권리자와 사용 범위를 확인합니다.'),
  );
  return wrap;
}

function contentFor(windowRecord) {
  if (windowRecord.kind === 'home') return createHomeContent();
  if (windowRecord.kind === 'about-intro') return createAboutIntroContent();
  if (windowRecord.kind === 'about-reading') return createAboutReadingContent();
  if (windowRecord.kind === 'contact-intro') return createContactIntroContent();
  if (windowRecord.kind === 'contact-email') return createContactEmailContent();
  const book = getBook(windowRecord.bookId);
  if (windowRecord.kind === 'cover') return createCoverContent(book);
  if (windowRecord.kind === 'bibliography') return createBibliographyContent(book);
  if (windowRecord.kind === 'note') return createNoteContent(book);
  if (windowRecord.kind === 'tool') return createToolContent(book);
  if (windowRecord.kind === 'sources') return createSourcesContent(book);
  return createRightsContent(book);
}

function renderWindow(windowRecord) {
  const article = el('article', `research-window window--${windowRecord.kind}`);
  article.dataset.windowId = windowRecord.id;
  if (windowRecord.tone) article.dataset.tone = windowRecord.tone;
  article.dataset.active = String(windowRecord.id === topWindowId());
  article.dataset.minimized = String(windowRecord.minimized);
  article.style.left = `${windowRecord.position.x}px`;
  article.style.top = `${windowRecord.position.y}px`;
  article.style.width = `${windowRecord.width}px`;
  article.style.zIndex = String(windowRecord.z);

  const bar = el('header', 'window-bar');
  bar.tabIndex = 0;
  bar.dataset.dragHandle = windowRecord.id;
  bar.setAttribute('aria-label', `${windowRecord.title} 창 이동 손잡이`);
  const title = el('strong', 'window-title', windowRecord.title);
  const controls = el('span', 'window-controls');
  controls.append(
    createWindowButton('toggle', windowRecord.minimized ? '창 펼치기' : '창 접기', windowRecord.minimized ? '+' : '−'),
    createWindowButton('close', '창 닫기', '×'),
  );
  bar.append(title, controls);
  article.append(bar);

  if (!windowRecord.minimized) {
    const content = el('div', 'window-content');
    content.append(contentFor(windowRecord));
    article.append(content);
  }
  return article;
}

function constrainRenderedWindows() {
  if (window.matchMedia('(max-width: 760px)').matches) return;
  [signboardLayer, windowLayer].forEach((layer) => {
    layer.querySelectorAll('.research-window').forEach((windowNode) => {
      const windowId = windowNode.dataset.windowId;
      const record = workspace.windows.find(({ id }) => id === windowId);
      if (!record) return;
      const bounds = windowNode.getBoundingClientRect();
      const position = constrainWindowPosition({
        position: record.position,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        windowWidth: bounds.width,
        windowHeight: bounds.height,
      });
      if (position.x === record.position.x && position.y === record.position.y) return;
      workspace = moveWindow(workspace, windowId, position);
      windowNode.style.left = `${position.x}px`;
      windowNode.style.top = `${position.y}px`;
    });
  });
}

function renderWindows() {
  const { signboard, research } = windowsByLayer(workspace.windows);
  signboardLayer.replaceChildren(...signboard.map(renderWindow));
  windowLayer.replaceChildren(...research.map(renderWindow));
  constrainRenderedWindows();
  renderMenus();
}

function createMenuBookButton(book) {
  const button = el('button', 'menu-row');
  button.type = 'button';
  button.dataset.openKind = 'cover';
  button.dataset.bookId = book.id;
  button.setAttribute('aria-pressed', String(workspace.windows.some(({ id }) => id === `cover-${book.id}`)));
  button.dataset.active = String(topWindowId() === `cover-${book.id}`);
  button.append(
    el('span', 'menu-circle', ''),
    el('span', 'menu-book-title', getMenuBookTitle(book.id)),
    el('span', 'menu-year', String(book.year)),
  );
  return button;
}

function createResearchMenuButton(book) {
  const button = el('button', 'menu-row');
  button.type = 'button';
  button.dataset.openKind = 'note';
  button.dataset.bookId = book.id;
  button.setAttribute('aria-pressed', String(workspace.windows.some(({ id }) => id === `note-${book.id}`)));
  button.dataset.active = String(topWindowId() === `note-${book.id}`);
  button.append(
    el('span', 'menu-circle', ''),
    el('span', 'menu-book-title', getMenuBookTitle(book.id, 'note')),
    el('span', 'menu-plus', '+'),
  );
  return button;
}

function renderMenus() {
  const aboutWindowIds = new Set(ABOUT_WINDOWS.map(({ id }) => id));
  const hasAboutWindow = workspace.windows.some(({ id }) => aboutWindowIds.has(id));
  const contactWindowIds = new Set(CONTACT_WINDOWS.map(({ id }) => id));
  const hasContactWindow = workspace.windows.some(({ id }) => contactWindowIds.has(id));
  aboutIntroButton.setAttribute('aria-pressed', String(hasAboutWindow));
  aboutIntroButton.dataset.active = String(aboutWindowIds.has(topWindowId()));
  contactButton.setAttribute('aria-pressed', String(hasContactWindow));
  contactButton.dataset.active = String(contactWindowIds.has(topWindowId()));
  bookMenu.replaceChildren(...BOOKS.map(createMenuBookButton));
  researchMenu.replaceChildren(...BOOKS.map(createResearchMenuButton));
  queueMenu.replaceChildren(
    ...TIMELINE.filter(({ status }) => status === 'queue').map((item) => {
      const row = el('p', 'queue-row');
      row.append(el('span', '', item.title), el('span', '', String(item.year)));
      return row;
    }),
  );
}

function renderLog() {
  activityLog.replaceChildren(
    ...logEntries.map((entry) => {
      const item = el('li');
      item.append(el('time', '', entry.time), el('span', '', entry.message));
      return item;
    }),
  );
}

function toggleResearch(kind, bookId) {
  const descriptor = descriptorFor(kind, bookId);
  const wasOpen = workspace.windows.some(({ id }) => id === descriptor.id);
  const label = descriptor.title.split('→').at(-1).trim();
  workspace = toggleWindowPresence(workspace, wasOpen ? descriptor : withRandomPosition(descriptor));
  addLog(`${getBook(bookId).shortTitle} / ${label} ${wasOpen ? '닫기' : '열기'}`);
  renderWindows();
}

function toggleAboutGroup(groupName) {
  const group = groupName === 'contact'
    ? { label: '연락처', windows: CONTACT_WINDOWS }
    : { label: '소개', windows: ABOUT_WINDOWS };
  const wasOpen = group.windows.every(({ id }) => (
    workspace.windows.some((windowRecord) => windowRecord.id === id)
  ));
  const windows = wasOpen ? group.windows : group.windows.map(withRandomPosition);
  workspace = toggleWindowGroup(workspace, windows);
  if (groupName === 'intro' && wasOpen) openReadingStatementId = null;
  addLog(`${group.label} ${wasOpen ? '닫기' : '열기'}`);
  renderWindows();
}

function handleWindowAction(button) {
  const windowNode = button.closest('.research-window');
  const windowId = windowNode?.dataset.windowId;
  if (!windowId) return;
  const record = workspace.windows.find(({ id }) => id === windowId);
  if (button.dataset.windowAction === 'close') {
    workspace = closeWindow(workspace, windowId);
    addLog(`${record.title} 닫기`);
  } else {
    workspace = toggleWindow(workspace, windowId);
    addLog(`${record.title} ${record.minimized ? '펼치기' : '접기'}`);
  }
  renderWindows();
}

function handleWorkspaceAction(action) {
  if (action === 'reset') {
    workspace = resetWorkspace(houseAppearance);
    openReadingStatementId = null;
    logEntries = [{ time: timeLabel(), message: '초기 배치로 돌아왔습니다.' }];
    renderLog();
    renderWindows();
    return;
  }
  const bookId = pickRandomBookId(Math.random());
  const descriptor = descriptorFor('tool', bookId);
  const wasOpen = workspace.windows.some(({ id }) => id === descriptor.id);
  workspace = openWindow(workspace, wasOpen ? descriptor : withRandomPosition(descriptor));
  addLog(`${getBook(bookId).shortTitle} / ${wasOpen ? '앞으로 이동' : '읽기 도구 열기'}`);
  renderWindows();
}

function setWindowActive(windowNode) {
  const windowId = windowNode.dataset.windowId;
  workspace = bringToFront(workspace, windowId);
  windowNode.style.zIndex = String(workspace.nextZ - 1);
  updateActiveWindows();
}

document.addEventListener('click', (event) => {
  const aboutToggle = event.target.closest('[data-about-toggle]');
  if (aboutToggle) {
    const willOpen = aboutMenu.hidden;
    aboutMenu.hidden = !willOpen;
    aboutToggle.querySelector('[aria-hidden="true"]').textContent = willOpen ? '−' : '+';
    aboutToggle.setAttribute('aria-expanded', String(willOpen));
    return;
  }

  const panelToggle = event.target.closest('[data-panel-toggle]');
  if (panelToggle) {
    const panel = document.querySelector(`#${panelToggle.dataset.panelToggle}`);
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    panelToggle.textContent = willOpen ? '−' : '+';
    panelToggle.setAttribute('aria-expanded', String(willOpen));
    panelToggle.setAttribute('aria-label', willOpen ? '패널 접기' : '패널 펼치기');
    return;
  }

  const windowAction = event.target.closest('[data-window-action]');
  if (windowAction) {
    event.stopPropagation();
    handleWindowAction(windowAction);
    return;
  }

  const readingStatement = event.target.closest('[data-reading-statement]');
  if (readingStatement) {
    const windowNode = readingStatement.closest('.research-window');
    workspace = bringToFront(workspace, windowNode.dataset.windowId);
    openReadingStatementId = toggleReadingStatement(
      openReadingStatementId,
      readingStatement.dataset.readingStatement,
    );
    renderWindows();
    return;
  }

  const aboutOpener = event.target.closest('[data-open-about]');
  if (aboutOpener) {
    toggleAboutGroup(aboutOpener.dataset.openAbout);
    return;
  }

  const opener = event.target.closest('[data-open-kind]');
  if (opener) {
    toggleResearch(opener.dataset.openKind, opener.dataset.bookId);
    return;
  }

  const workspaceAction = event.target.closest('[data-workspace-action]');
  if (workspaceAction) {
    handleWorkspaceAction(workspaceAction.dataset.workspaceAction);
    return;
  }

  const windowNode = event.target.closest('.research-window');
  if (windowNode) setWindowActive(windowNode);
});

document.addEventListener('pointerdown', (event) => {
  const handle = event.target.closest('[data-drag-handle]');
  if (!handle || event.target.closest('button') || window.matchMedia('(max-width: 760px)').matches) return;
  const windowNode = handle.closest('.research-window');
  const record = workspace.windows.find(({ id }) => id === windowNode.dataset.windowId);
  setWindowActive(windowNode);
  handle.setPointerCapture(event.pointerId);
  dragSession = {
    pointerId: event.pointerId,
    windowId: record.id,
    node: windowNode,
    startPointer: { x: event.clientX, y: event.clientY },
    startPosition: { ...record.position },
  };
});

document.addEventListener('pointermove', (event) => {
  if (!dragSession || dragSession.pointerId !== event.pointerId) return;
  const rawX = dragSession.startPosition.x + event.clientX - dragSession.startPointer.x;
  const rawY = dragSession.startPosition.y + event.clientY - dragSession.startPointer.y;
  const maxX = Math.max(0, window.innerWidth - 120);
  const maxY = Math.max(0, window.innerHeight - 36);
  const x = Math.min(maxX, Math.max(0, rawX));
  const y = Math.min(maxY, Math.max(0, rawY));
  dragSession.node.style.left = `${x}px`;
  dragSession.node.style.top = `${y}px`;
  dragSession.position = { x, y };
});

document.addEventListener('pointerup', (event) => {
  if (!dragSession || dragSession.pointerId !== event.pointerId) return;
  if (dragSession.position) {
    workspace = moveWindow(workspace, dragSession.windowId, dragSession.position);
  }
  dragSession = null;
});

document.addEventListener('keydown', (event) => {
  const handle = event.target.closest('[data-drag-handle]');
  if (!handle || !event.altKey || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  const windowId = handle.dataset.dragHandle;
  const record = workspace.windows.find(({ id }) => id === windowId);
  const delta = {
    ArrowLeft: { x: -10, y: 0 },
    ArrowRight: { x: 10, y: 0 },
    ArrowUp: { x: 0, y: -10 },
    ArrowDown: { x: 0, y: 10 },
  }[event.key];
  workspace = moveWindow(workspace, windowId, {
    x: record.position.x + delta.x,
    y: record.position.y + delta.y,
  });
  renderWindows();
  document.querySelector(`[data-drag-handle="${windowId}"]`)?.focus();
});

renderLog();
renderWindows();
