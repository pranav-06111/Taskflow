import { CheckCircle2 } from 'lucide-react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#25352D]/15 bg-white px-6 py-12 text-center">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#DDE8D9]/70 text-[#25352D]">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <p className="text-sm font-medium text-[#25352D]">Your list is clear</p>
        <p className="mt-1 text-xs text-[#777E78]">
          Add a task above to start organizing your day.
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Tasks">
      <div className="mb-3 flex items-center justify-between px-1">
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
            onDeleteTask={onDeleteTask}
          />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;
