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

    onAddTask({
      text: trimmedText,
      priority: 'Medium',
      category: 'Personal',
      dueDate: '',
    });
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
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="flex items-center gap-2 rounded-xl border border-[#25352D]/12 bg-white p-1 transition-colors duration-150 focus-within:border-[#25352D]/35">
        <div className="flex flex-1 items-center gap-2 px-2.5">
          <Plus className="h-4 w-4 shrink-0 text-[#777E78]" aria-hidden="true" />
          <label htmlFor="task-input" className="sr-only">
            Quick add task
          </label>
          <input
            id="task-input"
            type="text"
            value={taskText}
            onChange={handleInputChange}
            placeholder="Quick add a task..."
            className="w-full bg-transparent py-1.5 text-sm text-[#25352D] placeholder:text-[#777E78] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="shrink-0 cursor-pointer rounded-lg bg-[#DDE8D9]/75 px-3 py-1.5 text-xs font-medium text-[#25352D] transition-colors duration-150 hover:bg-[#DDE8D9] focus:outline-none focus:ring-2 focus:ring-[#25352D]/25 sm:text-sm"
        >
          Add
        </button>
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 px-1 text-xs text-rose-700"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}
    </form>
  );
}

export default TaskForm;
