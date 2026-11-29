import { Check, Trash2 } from 'lucide-react';

function TaskItem({ task, onToggleTask, onDeleteTask }) {
  return (
    <li
      className={`group flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 transition-all duration-150 ${
        task.completed
          ? 'border-[#25352D]/8 bg-white/75'
          : 'border-[#25352D]/10 bg-white hover:border-[#25352D]/25'
      }`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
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
          className={`flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#25352D]/25 ${
            task.completed
              ? 'border-[#25352D] bg-[#25352D] text-[#DDE8D9]'
              : 'border-[#25352D]/25 bg-white hover:border-[#25352D]/50'
          }`}
        >
          {task.completed && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
        </button>

        <span
          onClick={() => onToggleTask(task.id)}
          className={`cursor-pointer break-words text-sm transition-colors duration-150 sm:text-[15px] ${
            task.completed
              ? 'text-[#777E78] line-through'
              : 'text-[#25352D]'
          }`}
        >
          {task.text}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onDeleteTask(task.id)}
        aria-label={`Delete "${task.text}"`}
        className="shrink-0 cursor-pointer rounded-lg p-1.5 text-[#777E78] transition-all duration-150 hover:bg-[#F7F8F4] hover:text-[#25352D] focus:outline-none focus:ring-2 focus:ring-[#25352D]/20 sm:opacity-75 sm:group-hover:opacity-100"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
}

export default TaskItem;
