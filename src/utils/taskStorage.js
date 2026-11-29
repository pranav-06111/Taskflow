import { CATEGORIES, PRIORITIES } from './taskHelpers.js';

export const STORAGE_KEY = 'taskflow_tasks_v1';

function getDefaultStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

function isValidTask(item) {
  return (
    Boolean(item) &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    item.id.trim() !== '' &&
    typeof item.text === 'string' &&
    item.text.trim() !== ''
  );
}

function normalizeTask(item) {
  return {
    id: item.id,
    text: item.text,
    completed: Boolean(item.completed),
    priority: PRIORITIES.includes(item.priority) ? item.priority : 'Medium',
    category: CATEGORIES.includes(item.category) ? item.category : 'Personal',
    dueDate: typeof item.dueDate === 'string' ? item.dueDate : '',
  };
}

export function loadTasks(storage = getDefaultStorage()) {
  if (!storage) return [];

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(isValidTask).map(normalizeTask);
  } catch {
    return [];
  }
}

export function saveTasks(tasks, storage = getDefaultStorage()) {
  if (!storage || !Array.isArray(tasks)) return false;

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}
