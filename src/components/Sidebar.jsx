import { CheckSquare } from 'lucide-react';
import Logo from './Logo';

function Sidebar({ totalCount, pendingCount, completedCount }) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-[#25352D]/10 bg-white px-5 py-6 lg:flex">
      <div>
        <div className="mb-8 px-2">
          <Logo />
        </div>

        <nav aria-label="Workspace">
          <p className="mb-2 px-2.5 text-[11px] font-medium uppercase tracking-wider text-[#777E78]">
            Workspace
          </p>
          <div className="flex items-center justify-between rounded-lg bg-[#DDE8D9]/65 px-2.5 py-2 text-sm font-medium text-[#25352D]">
            <span className="flex items-center gap-2.5">
              <CheckSquare className="h-4 w-4 text-[#25352D]" />
              Today&apos;s Tasks
            </span>
            <span className="rounded-md bg-white/80 px-1.5 py-0.5 text-xs font-medium tabular-nums text-[#25352D]">
              {totalCount}
            </span>
          </div>
        </nav>
      </div>

      <div className="rounded-xl border border-[#25352D]/10 bg-[#F7F8F4] p-4">
        <p className="text-xs font-medium text-[#25352D]">Daily Overview</p>
        <p className="mt-1 text-xs leading-relaxed text-[#777E78]">
          {totalCount === 0
            ? 'Add your first task to begin your day with clarity.'
            : `${pendingCount} pending · ${completedCount} completed`}
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
