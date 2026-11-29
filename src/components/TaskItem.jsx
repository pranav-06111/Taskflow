function TaskItem({ task, onToggleTask, onDeleteTask }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-2xs transition-colors hover:border-neutral-300">
      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
          className="h-4 w-4 shrink-0 cursor-pointer rounded border-neutral-300 accent-neutral-900"
        />
        <span
          className={`break-words text-sm sm:text-base ${
            task.completed
              ? 'text-neutral-400 line-through'
              : 'text-neutral-800'
          }`}
        >
          {task.text}
        </span>
      </label>

      <button
        type="button"
        onClick={() => onDeleteTask(task.id)}
        aria-label={`Delete "${task.text}"`}
        className="shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;
