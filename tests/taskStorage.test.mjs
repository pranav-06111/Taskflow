import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY,
  loadTasks,
  saveTasks,
} from '../src/utils/taskStorage.js';

function createMockStorage(initialData = {}) {
  const store = { ...initialData };
  return {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(store, key)
        ? store[key]
        : null;
    },
    setItem(key, value) {
      store[key] = String(value);
    },
  };
}

test('saveTasks and loadTasks preserve all task properties', () => {
  const storage = createMockStorage();
  const sampleTasks = [
    {
      id: 'task-1',
      text: 'Finish React project',
      completed: false,
      priority: 'High',
      category: 'College',
      dueDate: '2026-12-05',
    },
    {
      id: 'task-2',
      text: 'Buy coffee beans',
      completed: true,
      priority: 'Low',
      category: 'Personal',
      dueDate: '',
    },
  ];

  const saved = saveTasks(sampleTasks, storage);
  assert.equal(saved, true);

  const loaded = loadTasks(storage);
  assert.deepEqual(loaded, sampleTasks);
});

test('loadTasks returns empty array when storage has no data', () => {
  const storage = createMockStorage();
  assert.deepEqual(loadTasks(storage), []);
});

test('loadTasks handles corrupted JSON safely', () => {
  const storage = createMockStorage({
    [STORAGE_KEY]: '{not-valid-json',
  });
  assert.deepEqual(loadTasks(storage), []);
});

test('loadTasks handles non-array JSON safely', () => {
  const storage = createMockStorage({
    [STORAGE_KEY]: JSON.stringify({ message: 'unexpected object' }),
  });
  assert.deepEqual(loadTasks(storage), []);
});

test('loadTasks filters invalid items and normalizes fallback fields', () => {
  const storage = createMockStorage({
    [STORAGE_KEY]: JSON.stringify([
      null,
      { id: '', text: 'Missing id' },
      { id: 'bad-text', text: '   ' },
      {
        id: 'valid-1',
        text: 'Valid task with bad metadata',
        completed: 1,
        priority: 'Urgent',
        category: 'Unknown',
        dueDate: 123,
      },
    ]),
  });

  const loaded = loadTasks(storage);
  assert.deepEqual(loaded, [
    {
      id: 'valid-1',
      text: 'Valid task with bad metadata',
      completed: true,
      priority: 'Medium',
      category: 'Personal',
      dueDate: '',
    },
  ]);
});

test('loadTasks and saveTasks handle storage exceptions gracefully', () => {
  const failingStorage = {
    getItem() {
      throw new Error('SecurityError');
    },
    setItem() {
      throw new Error('QuotaExceededError');
    },
  };

  assert.deepEqual(loadTasks(failingStorage), []);
  assert.equal(saveTasks([{ id: '1', text: 'Test' }], failingStorage), false);
});

test('loadTasks and saveTasks handle missing storage object safely', () => {
  assert.deepEqual(loadTasks(null), []);
  assert.equal(saveTasks([], null), false);
});
