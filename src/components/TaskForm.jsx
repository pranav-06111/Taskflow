import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [taskText, setTaskText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedText = taskText.trim();
    if (!trimmedText) {
      setErrorMessage('Please enter a task before adding.');
      return;
    }

    onAddTask(trimmedText);
    setTaskText('');
    setErrorMessage('');
  }

  function handleInputChange(event) {
    setTaskText(event.target.value);
    if (errorMessage && event.target.value.trim()) {
      setErrorMessage('');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor="task-input" className="sr-only">
          New task
        </label>
        <input
          id="task-input"
          type="text"
          value={taskText}
          onChange={handleInputChange}
          placeholder="Add a new task..."
          className="flex-1 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-500 focus:outline-none sm:text-base"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 sm:text-base"
        >
          Add Task
        </button>
      </div>
      {errorMessage && (
        <p role="alert" className="mt-2 text-xs text-neutral-600">
          {errorMessage}
        </p>
      )}
    </form>
  );
}

export default TaskForm;
