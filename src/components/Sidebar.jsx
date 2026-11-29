import { useEffect } from 'react';
import {
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Clock,
  GraduationCap,
  Inbox,
  User,
  X,
} from 'lucide-react';
import Logo from './Logo';

const VIEW_ITEMS = [
  { id: 'all', label: 'All Tasks', icon: Inbox },
  { id: 'pending', label: 'Pending', icon: Clock },
  { id: 'completed', label: 'Completed', icon: CheckCircle2 },
  { id: 'upcoming', label: 'Upcoming', icon: CalendarClock },
];

const CATEGORY_ITEMS = [
  { id: 'College', label: 'College', icon: GraduationCap },
  { id: 'Personal', label: 'Personal', icon: User },
  { id: 'Work', label: 'Work', icon: Briefcase },
];

function SidebarContent({ activeFilter, onSelectFilter, counts, onCloseMobile }) {
  function handleSelect(filterId) {
    onSelectFilter(filterId);
    if (onCloseMobile) {
      onCloseMobile();
    }
  }

  function renderNavButton(item) {
    const Icon = item.icon;
    const isActive = activeFilter === item.id;
    const count = counts[item.id] ?? 0;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelect(item.id)}
        aria-current={isActive ? 'page' : undefined}
        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm transition-colors duration-150 ${
          isActive
            ? 'bg-[#DDE8D9]/70 font-medium text-[#25352D]'
            : 'text-[#777E78] hover:bg-[#F7F8F4] hover:text-[#25352D]'
        }`}
      >
        <span className="flex items-center gap-2.5">
          <Icon className="h-4 w-4 shrink-0" />
          <span>{item.label}</span>
        </span>
        <span
          className={`rounded-md px-1.5 py-0.5 text-xs font-medium tabular-nums ${
            isActive
              ? 'bg-white/85 text-[#25352D]'
              : 'bg-[#F7F8F4] text-[#777E78]'
          }`}
        >
          {count}
        </span>
      </button>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <Logo />
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="cursor-pointer rounded-lg p-1.5 text-[#777E78] hover:bg-[#F7F8F4] hover:text-[#25352D] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav aria-label="Task views" className="space-y-1">
          <p className="mb-1.5 px-2.5 text-[11px] font-medium uppercase tracking-wider text-[#777E78]">
            Views
          </p>
          {VIEW_ITEMS.map(renderNavButton)}
        </nav>

        <nav aria-label="Task categories" className="space-y-1">
          <p className="mb-1.5 px-2.5 text-[11px] font-medium uppercase tracking-wider text-[#777E78]">
            Categories
          </p>
          {CATEGORY_ITEMS.map(renderNavButton)}
        </nav>
      </div>

      <div className="rounded-xl border border-[#25352D]/10 bg-[#F7F8F4] p-3.5">
        <p className="text-xs font-medium text-[#25352D]">Daily Focus</p>
        <p className="mt-1 text-xs leading-relaxed text-[#777E78]">
          {counts.all === 0
            ? 'Add a task to start your day with clarity.'
            : `${counts.pending} pending · ${counts.completed} completed`}
        </p>
      </div>
    </div>
  );
}

function Sidebar({
  activeFilter,
  onSelectFilter,
  counts,
  isMobileOpen,
  onCloseMobile,
}) {
  useEffect(() => {
    if (!isMobileOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen, onCloseMobile]);

  return (
    <>
      <aside className="hidden w-60 shrink-0 border-r border-[#25352D]/10 bg-white px-4 py-5 lg:block">
        <SidebarContent
          activeFilter={activeFilter}
          onSelectFilter={onSelectFilter}
          counts={counts}
        />
      </aside>

      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="presentation"
        >
          <div
            className="fixed inset-0 bg-[#25352D]/30"
            onClick={onCloseMobile}
          />
          <aside
            aria-label="Mobile navigation"
            className="relative z-10 h-full w-64 border-r border-[#25352D]/10 bg-white px-4 py-5 shadow-xl"
          >
            <SidebarContent
              activeFilter={activeFilter}
              onSelectFilter={onSelectFilter}
              counts={counts}
              onCloseMobile={onCloseMobile}
            />
          </aside>
        </div>
      )}
    </>
  );
}

export default Sidebar;
