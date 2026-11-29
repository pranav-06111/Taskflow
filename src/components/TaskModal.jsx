import { useEffect, useRef, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { CATEGORIES, PRIORITIES } from '../utils/taskHelpers';

function TaskModal({ onClose, onSave, editingTask }) {
  const [title, setTitle] = useState(editingTask ? editingTask.text : '');
  const [priority, setPriority] = useState(editingTask?.priority || 'Medium');
  const [category, setCategory] = useState(editingTask?.category || 'Personal');
  const [dueDate, setDueDate] = useState(editingTask?.dueDate || '');
  const [errorMessage, setErrorMessage] = useState('');
  const titleInputRef = useRef(null);

  const isEditing = Boolean(editingTask);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const focusTimer = setTimeout(() => {
      titleInputRef.current?.focus();
    }, 10);

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    };
  }, [onClose]);

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setErrorMessage('Please enter a task title.');
      titleInputRef.current?.focus();
      return;
    }

    onSave({
      text: trimmedTitle,
      priority,
      category,
      dueDate,
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#25352D]/30 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[#25352D]/12 bg-white p-5 shadow-lg sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="task-modal-title"
            className="text-lg font-semibold tracking-tight text-[#25352D]"
          >
            {isEditing ? 'Edit Task' : 'New Task'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1.5 text-[#777E78] transition-colors hover:bg-[#F7F8F4] hover:text-[#25352D] focus:outline-none focus:ring-2 focus:ring-[#25352D]/25"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="modal-task-title"
              className="mb-1.5 block text-xs font-medium text-[#25352D]"
            >
              Title
            </label>
            <input
              ref={titleInputRef}
              id="modal-task-title"
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                if (errorMessage && event.target.value.trim()) {
                  setErrorMessage('');
                }
              }}
              placeholder="e.g., Review lecture notes"
              className="w-full rounded-xl border border-[#25352D]/15 bg-[#F7F8F4]/50 px-3.5 py-2.5 text-sm text-[#25352D] placeholder:text-[#777E78] focus:border-[#25352D]/40 focus:bg-white focus:outline-none"
            />
            {errorMessage && (
              <p
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-task-priority"
                className="mb-1.5 block text-xs font-medium text-[#25352D]"
              >
                Priority
              </label>
              <select
                id="modal-task-priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#25352D]/15 bg-[#F7F8F4]/50 px-3 py-2 text-sm text-[#25352D] focus:border-[#25352D]/40 focus:bg-white focus:outline-none"
              >
                {PRIORITIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="modal-task-category"
                className="mb-1.5 block text-xs font-medium text-[#25352D]"
              >
                Category
              </label>
              <select
                id="modal-task-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#25352D]/15 bg-[#F7F8F4]/50 px-3 py-2 text-sm text-[#25352D] focus:border-[#25352D]/40 focus:bg-white focus:outline-none"
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="modal-task-due-date"
                className="text-xs font-medium text-[#25352D]"
              >
                Due Date <span className="font-normal text-[#777E78]">(optional)</span>
              </label>
              {dueDate && (
                <button
                  type="button"
                  onClick={() => setDueDate('')}
                  className="cursor-pointer text-xs text-[#777E78] hover:text-[#25352D]"
                >
                  Clear
                </button>
              )}
            </div>
            <input
              id="modal-task-due-date"
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              className="w-full rounded-xl border border-[#25352D]/15 bg-[#F7F8F4]/50 px-3.5 py-2 text-sm text-[#25352D] focus:border-[#25352D]/40 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-[#25352D]/12 bg-white px-4 py-2 text-sm font-medium text-[#777E78] transition-colors hover:bg-[#F7F8F4] hover:text-[#25352D]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-[#25352D] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1c2922] focus:outline-none focus:ring-2 focus:ring-[#25352D]/30"
            >
              {isEditing ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;
