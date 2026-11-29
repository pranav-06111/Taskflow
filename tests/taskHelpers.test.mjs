import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterTasks,
  formatDueDate,
  getNavCounts,
  isTaskOverdue,
  isTaskUpcoming,
} from '../src/utils/taskHelpers.js';

const TODAY = '2026-11-29';

const sampleTasks = [
  {
    id: '1',
    text: 'Submit OS assignment',
    completed: false,
    priority: 'High',
    category: 'College',
    dueDate: '2026-11-27',
  },
  {
    id: '2',
    text: 'Prepare sprint demo',
    completed: false,
    priority: 'Medium',
    category: 'Work',
    dueDate: '2026-12-01',
  },
  {
    id: '3',
    text: 'Buy groceries',
    completed: true,
    priority: 'Low',
    category: 'Personal',
    dueDate: '2026-11-28',
  },
  {
    id: '4',
    text: 'Call dentist',
    completed: false,
    priority: 'Medium',
    category: 'Personal',
    dueDate: '',
  },
];

test('isTaskOverdue highlights only pending tasks past dueDate', () => {
  assert.equal(isTaskOverdue(sampleTasks[0], TODAY), true);
  assert.equal(isTaskOverdue(sampleTasks[1], TODAY), false);
  assert.equal(isTaskOverdue(sampleTasks[2], TODAY), false);
  assert.equal(isTaskOverdue(sampleTasks[3], TODAY), false);
});

test('isTaskUpcoming matches pending tasks with dueDate >= today', () => {
  assert.equal(isTaskUpcoming(sampleTasks[0], TODAY), false);
  assert.equal(isTaskUpcoming(sampleTasks[1], TODAY), true);
  assert.equal(isTaskUpcoming(sampleTasks[2], TODAY), false);
  assert.equal(isTaskUpcoming(sampleTasks[3], TODAY), false);
});

test('getNavCounts computes accurate view and category counts', () => {
  const counts = getNavCounts(sampleTasks, TODAY);
  assert.deepEqual(counts, {
    all: 4,
    pending: 3,
    completed: 1,
    upcoming: 1,
    College: 1,
    Personal: 2,
    Work: 1,
  });
});

test('filterTasks handles all views, categories, and real-time search', () => {
  assert.equal(filterTasks(sampleTasks, 'all', '', TODAY).length, 4);
  assert.equal(filterTasks(sampleTasks, 'pending', '', TODAY).length, 3);
  assert.equal(filterTasks(sampleTasks, 'completed', '', TODAY).length, 1);
  assert.equal(filterTasks(sampleTasks, 'upcoming', '', TODAY).length, 1);
  assert.equal(filterTasks(sampleTasks, 'College', '', TODAY).length, 1);
  assert.equal(filterTasks(sampleTasks, 'Personal', '', TODAY).length, 2);
  assert.equal(filterTasks(sampleTasks, 'Work', '', TODAY).length, 1);

  const searchResult = filterTasks(sampleTasks, 'all', '  sprint ', TODAY);
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].id, '2');

  const combinedResult = filterTasks(sampleTasks, 'Personal', 'dentist', TODAY);
  assert.equal(combinedResult.length, 1);
  assert.equal(combinedResult[0].id, '4');
});

test('formatDueDate formats YYYY-MM-DD cleanly', () => {
  assert.equal(formatDueDate(''), '');
  assert.equal(formatDueDate('2026-11-29'), 'Nov 29');
});
