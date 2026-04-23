const STORAGE_KEY = 'multi-purpose-form-builder';
const TEMPLATE_KEY = `${STORAGE_KEY}-template`;

function loadDraftMap() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveDraftMap(drafts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
  } catch {
    // Ignore storage failures so the form remains usable.
  }
}

export function loadPersistedForm(templateId) {
  return loadDraftMap()[templateId] ?? null;
}

export function savePersistedForm(templateId, data) {
  const drafts = loadDraftMap();
  drafts[templateId] = data;
  saveDraftMap(drafts);
}

export function clearPersistedForm(templateId) {
  const drafts = loadDraftMap();
  delete drafts[templateId];

  try {
    if (Object.keys(drafts).length === 0) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      saveDraftMap(drafts);
    }
  } catch {
    // Ignore storage failures so submission can still succeed.
  }
}

export function loadSelectedTemplate() {
  try {
    return localStorage.getItem(TEMPLATE_KEY);
  } catch {
    return null;
  }
}

export function saveSelectedTemplate(templateId) {
  try {
    localStorage.setItem(TEMPLATE_KEY, templateId);
  } catch {
    // Ignore storage failures so the form remains usable.
  }
}
