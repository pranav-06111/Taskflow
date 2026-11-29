function TaskStats({ totalCount, pendingCount, completedCount }) {
  const stats = [
    { label: 'Total', value: totalCount },
    { label: 'Pending', value: pendingCount },
    { label: 'Completed', value: completedCount },
  ];

  return (
    <section aria-label="Task summary" className="mb-6 grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-center shadow-2xs"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            {stat.label}
          </p>
          <p className="mt-1 text-2xl font-semibold text-neutral-900">
            {stat.value}
          </p>
        </div>
      ))}
    </section>
  );
}

export default TaskStats;
