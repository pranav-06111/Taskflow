import { CheckCircle2, Clock, ListTodo } from 'lucide-react';

function TaskStats({ totalCount, pendingCount, completedCount }) {
  const progressPercentage =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const stats = [
    {
      label: 'Total Tasks',
      value: totalCount,
      icon: ListTodo,
    },
    {
      label: 'Pending',
      value: pendingCount,
      icon: Clock,
    },
    {
      label: 'Completed',
      value: completedCount,
      icon: CheckCircle2,
    },
  ];

  return (
    <section aria-label="Task summary" className="mb-6 space-y-3">
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-[#25352D]/10 bg-white p-3.5 transition-colors duration-150 hover:border-[#25352D]/20 sm:p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#777E78]">{stat.label}</p>
                <span className="hidden h-7 w-7 items-center justify-center rounded-lg bg-[#DDE8D9]/60 text-[#25352D] sm:flex">
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-2 text-xl font-semibold tabular-nums tracking-tight text-[#25352D] sm:text-2xl">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#25352D]/10 bg-white px-4 py-3.5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-[#25352D]">Completion Progress</span>
          <span className="tabular-nums text-[#777E78]">
            {completedCount} of {totalCount} ({progressPercentage}%)
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Task completion progress"
          aria-valuenow={progressPercentage}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full overflow-hidden rounded-full bg-[#DDE8D9]/70"
        >
          <div
            className="h-full rounded-full bg-[#25352D] transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>
    </section>
  );
}

export default TaskStats;
