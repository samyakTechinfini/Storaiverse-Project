export function BooksStatus() {
  const total = 1282;
  const completed = 842;
  const inProgress = 410;
  const failed = 12;

  const completedPct = completed / total;
  const inProgressPct = inProgress / total;

  const R = 60,
    cx = 80,
    cy = 80,
    strokeW = 18;
  const circ = 2 * Math.PI * R;

  const completedDash = circ * completedPct;
  const inProgressDash = circ * inProgressPct;

  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5 flex flex-col">
      <div>
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-800 dark:text-white">
          Books Status
        </h2>
        <p className="text-xs text-gray-400 tracking-wider mt-0.5">
          All Time Generation Breakdown
        </p>
      </div>

      <div className="flex items-center gap-8 mt-6 flex-wrap">
        {/* SVG Donut */}
        <div className="relative flex-shrink-0">
          <svg width="160" height="160" viewBox="0 0 160 160">
            {/* Background track */}
            <circle
              cx={cx}
              cy={cy}
              r={R}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth={strokeW}
            />
            {/* Completed - blue */}
            <circle
              cx={cx}
              cy={cy}
              r={R}
              fill="none"
              stroke="#3b82f6"
              strokeWidth={strokeW}
              strokeDasharray={`${completedDash} ${circ}`}
              strokeDashoffset={circ / 4}
              strokeLinecap="butt"
            />
            {/* In Progress - amber */}
            <circle
              cx={cx}
              cy={cy}
              r={R}
              fill="none"
              stroke="#f59e0b"
              strokeWidth={strokeW}
              strokeDasharray={`${inProgressDash} ${circ}`}
              strokeDashoffset={circ / 4 - completedDash}
              strokeLinecap="butt"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {total.toLocaleString()}
            </span>
            <span className="text-xs text-gray-400">TOTAL</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-4">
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
    </div>
  );
}
