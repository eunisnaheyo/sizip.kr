const CORE_BOOK_IDS = ['six-tree', 'marana', 'sad-potato'];
export const HOUSE_TONES = ['yellow', 'blue', 'pink', 'gray'];

export const DEFAULT_WINDOWS = [
  {
    id: 'home',
    kind: 'home',
    title: '집',
    position: { x: 835, y: 44 },
    width: 420,
    tone: 'yellow',
    z: 1,
    minimized: false,
  },
];

function cloneWindow(windowRecord) {
  return {
    ...windowRecord,
    position: { ...windowRecord.position },
  };
}

function normalizeSeed(seed) {
  const value = Number(seed);
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
}

export function nextHouseTone(previousTone) {
  const index = HOUSE_TONES.indexOf(previousTone);
  return index < 0 ? HOUSE_TONES[0] : HOUSE_TONES[(index + 1) % HOUSE_TONES.length];
}

export function randomWindowPosition({
  viewportWidth,
  viewportHeight,
  windowWidth = 420,
  seedX = Math.random(),
  seedY = Math.random(),
}) {
  const margin = 12;
  const minimumX = viewportWidth > 760 ? 270 : margin;
  const maximumX = Math.max(minimumX, viewportWidth - windowWidth - margin);
  const maximumY = Math.max(margin, viewportHeight - 180);
  return {
    x: Math.round(minimumX + (maximumX - minimumX) * normalizeSeed(seedX)),
    y: Math.round(margin + (maximumY - margin) * normalizeSeed(seedY)),
  };
}

export function constrainWindowPosition({
  position,
  viewportWidth,
  viewportHeight,
  windowWidth,
  windowHeight,
  minimumX = 270,
  margin = 12,
}) {
  const maximumX = Math.max(minimumX, viewportWidth - windowWidth - margin);
  const maximumY = Math.max(margin, viewportHeight - windowHeight - margin);
  return {
    x: Math.min(maximumX, Math.max(minimumX, position.x)),
    y: Math.min(maximumY, Math.max(margin, position.y)),
  };
}

export function windowsByLayer(windows) {
  return windows.reduce((layers, windowRecord) => {
    const layer = windowRecord.kind === 'home' ? layers.signboard : layers.research;
    layer.push(windowRecord);
    return layers;
  }, { signboard: [], research: [] });
}

export function createWorkspace(homeAppearance = {}) {
  const windows = DEFAULT_WINDOWS.map(cloneWindow).map((windowRecord) => (
    windowRecord.id === 'home'
      ? {
          ...windowRecord,
          ...(homeAppearance.tone ? { tone: homeAppearance.tone } : {}),
          position: { ...(homeAppearance.position ?? windowRecord.position) },
        }
      : windowRecord
  ));
  return {
    windows,
    nextZ: Math.max(...windows.map(({ z }) => z)) + 1,
  };
}

export function openWindow(workspace, input) {
  const existing = workspace.windows.find((windowRecord) => windowRecord.id === input.id);
  const windows = workspace.windows.filter((windowRecord) => windowRecord.id !== input.id);
  const position = existing?.position ?? input.position ?? { x: 420, y: 190 };
  const nextWindow = {
    width: 420,
    minimized: false,
    ...input,
    ...existing,
    position: { ...position },
    minimized: false,
    z: workspace.nextZ,
  };

  return {
    ...workspace,
    nextZ: workspace.nextZ + 1,
    windows: [...windows, nextWindow],
  };
}

export function toggleWindowPresence(workspace, input) {
  const isOpen = workspace.windows.some((windowRecord) => windowRecord.id === input.id);
  return isOpen ? closeWindow(workspace, input.id) : openWindow(workspace, input);
}

export function openWindowGroup(workspace, inputs) {
  return inputs.reduce((nextWorkspace, input) => openWindow(nextWorkspace, input), workspace);
}

export function toggleWindowGroup(workspace, inputs) {
  const groupIds = new Set(inputs.map(({ id }) => id));
  const isComplete = inputs.every(({ id }) => (
    workspace.windows.some((windowRecord) => windowRecord.id === id)
  ));

  if (isComplete) {
    return {
      ...workspace,
      windows: workspace.windows.filter(({ id }) => !groupIds.has(id)),
    };
  }

  return openWindowGroup(workspace, inputs);
}

export function closeWindow(workspace, windowId) {
  return {
    ...workspace,
    windows: workspace.windows.filter((windowRecord) => windowRecord.id !== windowId),
  };
}

export function toggleWindow(workspace, windowId) {
  return {
    ...workspace,
    windows: workspace.windows.map((windowRecord) => (
      windowRecord.id === windowId
        ? { ...windowRecord, minimized: !windowRecord.minimized }
        : windowRecord
    )),
  };
}

export function moveWindow(workspace, windowId, position) {
  return {
    ...workspace,
    windows: workspace.windows.map((windowRecord) => {
      if (windowRecord.id !== windowId) return windowRecord;
      const x = Number.isFinite(position.x) ? Math.max(0, position.x) : windowRecord.position.x;
      const y = Number.isFinite(position.y) ? Math.max(0, position.y) : windowRecord.position.y;
      return { ...windowRecord, position: { x, y } };
    }),
  };
}

export function bringToFront(workspace, windowId) {
  const existing = workspace.windows.find((windowRecord) => windowRecord.id === windowId);
  if (!existing) return workspace;
  return {
    ...workspace,
    nextZ: workspace.nextZ + 1,
    windows: [
      ...workspace.windows.filter((windowRecord) => windowRecord.id !== windowId),
      { ...existing, position: { ...existing.position }, z: workspace.nextZ },
    ],
  };
}

export function resetWorkspace(homeAppearance = {}) {
  return createWorkspace(homeAppearance);
}

export function pickRandomBookId(seed = Math.random()) {
  const value = Number(seed);
  const normalized = Number.isFinite(value) ? Math.min(0.999999, Math.max(0, value)) : 0;
  return CORE_BOOK_IDS[Math.floor(normalized * CORE_BOOK_IDS.length)];
}
