export const STORAGE_KEY = 'hsda-ish-assessment-v1';

export function createState() {
  return { hospital: '', evaluator: '', evaluationDate: '', responses: {}, evidence: {}, notes: '' };
}

export function serializeState(state) {
  return JSON.stringify(state);
}

export function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...createState(), ...JSON.parse(saved) } : createState();
  } catch {
    return createState();
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, serializeState(state));
}
