export function BooksStatus() {
  const total = 1282;
  const completed = 842;
  const inProgress = 410;
  const failed = 12;

  const R = 60;
  const cx = 80;
  const cy = 80;
  const strokeW = 18;
  const circ = 2 * Math.PI * R;

  const completedPct = completed / total;
  const inProgressPct = inProgress / total;

  const completedDash = circ * completedPct;
  const inProgressDash = circ * inProgressPct;

  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5 flex flex-col">
      {/* Header */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 dark:text-white">
          Books Status
        </h2>
        <p className="text-xs text-gray-400 tracking-wider mt-0.5">
          All Time Generation Breakdown
        </p>
      </div>

      {/* Chart */}
      <div className="flex items-center justify-center mt-6">
        <div className="relative w-[260px] h-[260px]">
          <svg
            width="260"
            height="260"
            viewBox="0 0 160 160"
            className="-rotate-90"
          >
            {/* Background */}
            <circle
              cx={cx}
              cy={cy}
              r={R}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth={strokeW}
            />

            {/* Completed */}
            <circle
              cx={cx}
              cy={cy}
              r={R}
              fill="none"
              stroke="#3b82f6"
              strokeWidth={strokeW}
              strokeDasharray={`${completedDash} ${circ}`}
              strokeDashoffset="0"
              strokeLinecap="round"
            />

            {/* In Progress */}
            <circle
              cx={cx}
              cy={cy}
              r={R}
              fill="none"
              stroke="#f59e0b"
              strokeWidth={strokeW}
              strokeDasharray={`${inProgressDash} ${circ}`}
              strokeDashoffset={-completedDash}
              strokeLinecap="round"
            />
          </svg>

          {/* CENTER LABEL (FIXED & CLEAN) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              {total.toLocaleString()}
            </span>
            <span className="text-xs text-gray-400 tracking-wide mt-1">
              TOTAL BOOKS
            </span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-3 mt-6">
        {[
          { label: "Completed", value: completed, color: "bg-emerald-500" },
          { label: "In Progress", value: inProgress, color: "bg-amber-400" },
          { label: "Failed", value: failed, color: "bg-red-500" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-6"
          >
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {item.label}
              </span>
            </div>
            <span className="text-sm font-semibold text-gray-800 dark:text-white">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
