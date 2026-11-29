import { CheckCircle2, SearchX } from 'lucide-react';
import TaskItem from './TaskItem';

function TaskList({
  tasks,
  totalCount,
  hasActiveFilters,
  onResetFilters,
  onToggleTask,
  onEditTask,
  onDeleteTask,
  todayStr,
}) {
  if (totalCount === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#25352D]/15 bg-white px-6 py-10 text-center">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#DDE8D9]/70 text-[#25352D]">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <p className="text-sm font-medium text-[#25352D]">Your list is clear</p>
        <p className="mt-1 text-xs text-[#777E78]">
          Add a task above or click New Task to get started.
        </p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#25352D]/15 bg-white px-6 py-10 text-center">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F8F4] text-[#777E78]">
          <SearchX className="h-5 w-5" />
        </div>
        <p className="text-sm font-medium text-[#25352D]">No matching tasks</p>
        <p className="mt-1 text-xs text-[#777E78]">
          Try a different search term or switch views.
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-3 cursor-pointer rounded-lg border border-[#25352D]/12 bg-[#F7F8F4] px-3 py-1.5 text-xs font-medium text-[#25352D] transition-colors hover:bg-[#DDE8D9]/60"
          >
            Reset filters
          </button>
        )}
      </div>
    );
  }

  return (
    <section aria-label="Tasks">
      <div className="mb-2.5 flex items-center justify-between px-1">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[#777E78]">
          Tasks
        </h2>
        <span className="rounded-md bg-[#DDE8D9]/70 px-2 py-0.5 text-xs font-medium tabular-nums text-[#25352D]">
          {tasks.length}
        </span>
      </div>

      <ul className="space-y-2" aria-label="Task list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleTask={onToggleTask}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
            todayStr={todayStr}
          />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;
