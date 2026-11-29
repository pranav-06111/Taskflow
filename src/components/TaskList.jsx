import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-neutral-300 bg-white/60 px-6 py-10 text-center">
        <p className="text-sm font-medium text-neutral-600">No tasks yet</p>
        <p className="mt-1 text-xs text-neutral-400">
          Add your first task above to get started.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-2.5" aria-label="Task list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
