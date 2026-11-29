import { useState } from 'react';
import { AlertCircle, Plus } from 'lucide-react';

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
      <div className="flex flex-col gap-2 rounded-xl border border-[#25352D]/12 bg-white p-1.5 transition-colors duration-150 focus-within:border-[#25352D]/35 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2.5 px-2.5">
          <Plus className="h-4 w-4 shrink-0 text-[#777E78]" aria-hidden="true" />
          <label htmlFor="task-input" className="sr-only">
            New task
          </label>
          <input
            id="task-input"
            type="text"
            value={taskText}
            onChange={handleInputChange}
            placeholder="Add a new task..."
            className="w-full bg-transparent py-2 text-sm text-[#25352D] placeholder:text-[#777E78] focus:outline-none sm:text-[15px]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#25352D] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1c2922] focus:outline-none focus:ring-2 focus:ring-[#25352D]/30 focus:ring-offset-1"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Task</span>
        </button>
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="mt-2 flex items-center gap-1.5 px-1 text-xs text-[#777E78]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#25352D]" />
          <span>{errorMessage}</span>
        </p>
      )}
    </form>
  );
}

export default TaskForm;
