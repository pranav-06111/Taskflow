import { Calendar, Check, Pencil, Trash2 } from 'lucide-react';
import { formatDueDate, isTaskOverdue } from '../utils/taskHelpers';

const PRIORITY_STYLES = {
  High: 'border-rose-200/80 bg-rose-50 text-rose-700',
  Medium: 'border-amber-200/80 bg-amber-50 text-amber-700',
  Low: 'border-[#25352D]/10 bg-[#DDE8D9]/65 text-[#25352D]',
};

function TaskItem({ task, onToggleTask, onEditTask, onDeleteTask, todayStr }) {
  const overdue = isTaskOverdue(task, todayStr);
  const priorityStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium;

  return (
    <li
      className={`group flex items-start justify-between gap-3 rounded-xl border px-3.5 py-3 transition-all duration-150 ${
        overdue
          ? 'border-rose-200 bg-rose-50/25 hover:border-rose-300'
          : task.completed
            ? 'border-[#25352D]/8 bg-white/75'
            : 'border-[#25352D]/10 bg-white hover:border-[#25352D]/25'
      }`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <button
          type="button"
          role="checkbox"
          aria-checked={task.completed}
          aria-label={
            task.completed
              ? `Mark "${task.text}" as pending`
              : `Mark "${task.text}" as completed`
          }
          onClick={() => onToggleTask(task.id)}
          className={`mt-0.5 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#25352D]/25 ${
            task.completed
              ? 'border-[#25352D] bg-[#25352D] text-[#DDE8D9]'
              : 'border-[#25352D]/25 bg-white hover:border-[#25352D]/50'
          }`}
        >
          {task.completed && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
        </button>

        <div className="min-w-0 flex-1">
          <p
            onClick={() => onToggleTask(task.id)}
            className={`cursor-pointer break-words text-sm leading-snug transition-colors duration-150 sm:text-[15px] ${
              task.completed
                ? 'text-[#777E78] line-through'
                : 'text-[#25352D]'
            }`}
          >
            {task.text}
          </p>

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${priorityStyle}`}
            >
              {task.priority}
            </span>

            <span className="inline-flex items-center rounded-md border border-[#25352D]/10 bg-[#F7F8F4] px-2 py-0.5 text-[11px] font-medium text-[#777E78]">
              {task.category}
            </span>

            {task.dueDate && (
              <span
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                  overdue
                    ? 'border-rose-200/80 bg-rose-50 text-rose-700'
                    : 'border-[#25352D]/10 bg-[#F7F8F4] text-[#777E78]'
                }`}
              >
                <Calendar className="h-3 w-3" aria-hidden="true" />
                <span>
                  {overdue ? `Overdue · ${formatDueDate(task.dueDate)}` : formatDueDate(task.dueDate)}
                </span>
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => onEditTask(task)}
          aria-label={`Edit "${task.text}"`}
          className="cursor-pointer rounded-lg p-1.5 text-[#777E78] transition-all duration-150 hover:bg-[#F7F8F4] hover:text-[#25352D] focus:outline-none focus:ring-2 focus:ring-[#25352D]/20 sm:opacity-75 sm:group-hover:opacity-100"
        >
          <Pencil className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => onDeleteTask(task.id)}
          aria-label={`Delete "${task.text}"`}
          className="cursor-pointer rounded-lg p-1.5 text-[#777E78] transition-all duration-150 hover:bg-[#F7F8F4] hover:text-[#25352D] focus:outline-none focus:ring-2 focus:ring-[#25352D]/20 sm:opacity-75 sm:group-hover:opacity-100"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
