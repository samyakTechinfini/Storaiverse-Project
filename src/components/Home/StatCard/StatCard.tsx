import React from "react";

export function StatCard({
  title,
  value,
  icon,
  trend,
  trendValue,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend: "up" | "down";
  trendValue: string;
}) {
  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-white/5">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span
            className={`text-xs font-semibold flex items-center gap-0.5 ${
              trend === "up" ? "text-emerald-500" : "text-red-500"
            }`}
          >
            {trend === "up" ? (
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            ) : (
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            )}
            {trendValue}
          </span>
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mt-1">
            {title}
          </p>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-0.5">
            {value}
          </h3>
        </div>
        <div className="bg-blue-50 dark:bg-blue-500/10 p-3 rounded-xl">
          {icon}
        </div>
      </div>
    </div>
  );
}
