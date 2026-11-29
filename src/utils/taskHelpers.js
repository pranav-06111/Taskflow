export const PRIORITIES = ['High', 'Medium', 'Low'];
export const CATEGORIES = ['College', 'Personal', 'Work'];

export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isTaskOverdue(task, todayStr = getTodayDateString()) {
  return Boolean(!task.completed && task.dueDate && task.dueDate < todayStr);
}

export function isTaskUpcoming(task, todayStr = getTodayDateString()) {
  return Boolean(!task.completed && task.dueDate && task.dueDate >= todayStr);
}

export function formatDueDate(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function getNavCounts(tasks, todayStr = getTodayDateString()) {
  return {
    all: tasks.length,
    pending: tasks.filter((task) => !task.completed).length,
    completed: tasks.filter((task) => task.completed).length,
    upcoming: tasks.filter((task) => isTaskUpcoming(task, todayStr)).length,
    College: tasks.filter((task) => task.category === 'College').length,
    Personal: tasks.filter((task) => task.category === 'Personal').length,
    Work: tasks.filter((task) => task.category === 'Work').length,
  };
}

export function filterTasks(
  tasks,
  activeFilter,
  searchQuery,
  todayStr = getTodayDateString()
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return tasks.filter((task) => {
    let matchesFilter = true;

    if (activeFilter === 'pending') {
      matchesFilter = !task.completed;
    } else if (activeFilter === 'completed') {
      matchesFilter = task.completed;
    } else if (activeFilter === 'upcoming') {
      matchesFilter = isTaskUpcoming(task, todayStr);
    } else if (CATEGORIES.includes(activeFilter)) {
      matchesFilter = task.category === activeFilter;
    }

    if (!matchesFilter) return false;
    if (!normalizedQuery) return true;

    return task.text.toLowerCase().includes(normalizedQuery);
  });
}
