import { useState } from 'react';
import { Calendar, Menu, Plus } from 'lucide-react';
import Logo from './Logo';

const FILTER_TITLES = {
  all: 'All Tasks',
  pending: 'Pending Tasks',
  completed: 'Completed Tasks',
  upcoming: 'Upcoming Tasks',
  College: 'College',
  Personal: 'Personal',
  Work: 'Work',
};

function Header({ activeFilter, onOpenNewTask, onOpenMobileNav }) {
  const [formattedDate] = useState(() =>
    new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  );

  const viewTitle = FILTER_TITLES[activeFilter] || 'All Tasks';

  return (
    <header className="mb-4">
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <Logo size="sm" />
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="cursor-pointer rounded-lg border border-[#25352D]/12 bg-white p-2 text-[#25352D] transition-colors hover:bg-[#DDE8D9]/40"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#777E78]">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span>{formattedDate}</span>
          </div>
          <h1 className="mt-1 text-xl font-semibold tracking-tight text-[#25352D] sm:text-2xl">
            {viewTitle}
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenNewTask}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#25352D] px-3.5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1c2922] focus:outline-none focus:ring-2 focus:ring-[#25352D]/30"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Task</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
