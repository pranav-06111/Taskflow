import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import Sidebar from './components/Sidebar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import TaskStats from './components/TaskStats';
import {
  filterTasks,
  getNavCounts,
  getTodayDateString,
} from './utils/taskHelpers';
import { loadTasks, saveTasks } from './utils/taskStorage';

function App() {
  const [tasks, setTasks] = useState(() => loadTasks());
  const lastSavedTasksRef = useRef(tasks);

  useEffect(() => {
    if (lastSavedTasksRef.current === tasks) {
      return;
    }

    lastSavedTasksRef.current = tasks;
    saveTasks(tasks);
  }, [tasks]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const todayStr = getTodayDateString();

  function handleAddTask({ text, priority, category, dueDate }) {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      priority: priority || 'Medium',
      category: category || 'Personal',
      dueDate: dueDate || '',
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
  }

  function handleUpdateTask(taskId, updates) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, ...updates } : task
      )
    );
  }

  function handleToggleTask(taskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleDeleteTask(taskId) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  }

  function handleOpenNewModal() {
    setEditingTask(null);
    setIsModalOpen(true);
  }

  function handleOpenEditModal(task) {
    setEditingTask(task);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setEditingTask(null);
  }

  function handleSaveModalTask(taskData) {
    if (editingTask) {
      handleUpdateTask(editingTask.id, taskData);
    } else {
      handleAddTask(taskData);
    }
  }

  function handleResetFilters() {
    setActiveFilter('all');
    setSearchQuery('');
  }

  const navCounts = getNavCounts(tasks, todayStr);
  const visibleTasks = filterTasks(tasks, activeFilter, searchQuery, todayStr);
  const hasActiveFilters = activeFilter !== 'all' || searchQuery.trim() !== '';

  return (
    <div className="flex min-h-screen bg-[#F7F8F4] text-[#25352D]">
      <Sidebar
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
        counts={navCounts}
        isMobileOpen={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
      />

      <main className="flex-1 px-4 py-5 sm:px-8 sm:py-7">
        <div className="mx-auto w-full max-w-2xl">
          <Header
            activeFilter={activeFilter}
            onOpenNewTask={handleOpenNewModal}
            onOpenMobileNav={() => setIsMobileNavOpen(true)}
          />

          <TaskStats
            totalCount={navCounts.all}
            pendingCount={navCounts.pending}
            completedCount={navCounts.completed}
          />

          <div className="mb-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </div>

          <TaskForm onAddTask={handleAddTask} />

          <TaskList
            tasks={visibleTasks}
            totalCount={navCounts.all}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
            onToggleTask={handleToggleTask}
            onEditTask={handleOpenEditModal}
            onDeleteTask={handleDeleteTask}
            todayStr={todayStr}
          />
        </div>
      </main>

      {isModalOpen && (
        <TaskModal
          key={editingTask ? editingTask.id : 'new'}
          onClose={handleCloseModal}
          onSave={handleSaveModalTask}
          editingTask={editingTask}
        />
      )}
    </div>
  );
}

export default App;
