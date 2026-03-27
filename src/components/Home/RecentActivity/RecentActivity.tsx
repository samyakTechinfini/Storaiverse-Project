import Link from "next/link";

interface ActivityTag {
  label: string;
  color: string;
}

interface Activity {
  title: string;
  description: string;
  time: string;
  accentColor: string;
  tags: ActivityTag[];
}

const activities: Activity[] = [
  {
    title: "New Order #48922",
    description: "The Alchemist's Guide by J. Miller",
    time: "2m ago",
    accentColor: "bg-blue-500",
    tags: [
      {
        label: "Retail",
        color: "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
      },
      {
        label: "$42.00",
        color: "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
      },
    ],
  },
  {
    title: "AI Generation Slowdown",
    description: "Worker node US-WEST-2 reporting high latency",
    time: "14m ago",
    accentColor: "bg-orange-400",
    tags: [
      {
        label: "Performance",
        color:
          "bg-orange-50 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400",
      },
    ],
  },
  {
    title: "Model Update Success",
    description: "Luminous-V4.2 deployed to production cluster",
    time: "1h ago",
    accentColor: "bg-emerald-500",
    tags: [
      {
        label: "Deployment",
        color:
          "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
      },
    ],
  },
  {
    title: "New User Registration",
    description: "Marcus Thorne joined the platform",
    time: "3h ago",
    accentColor: "bg-gray-300 dark:bg-gray-600",
    tags: [
      {
        label: "Social",
        color: "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
      },
    ],
  },
];

export function RecentActivity() {
  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-white/5">
        <h2 className="text-base font-bold text-gray-900 dark:text-white">
          Recent Activity
        </h2>
        <Link
          href="#"
          className="text-sm font-semibold text-blue-500 hover:text-blue-600 transition-colors"
        >
          View All
        </Link>
      </div>

      {/* Activity list */}
      <div className="divide-y divide-gray-50 dark:divide-white/5">
        {activities.map((item, idx) => (
          <div
            key={idx}
            className="flex gap-4 px-6 py-4 hover:bg-gray-50/60 dark:hover:bg-white/[0.02] transition-colors"
          >
            {/* Accent bar */}
            <div className="flex flex-col items-center pt-1 flex-shrink-0">
              <span
                className={`w-1 h-full min-h-[2.5rem] rounded-full ${item.accentColor}`}
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">
                  {item.title}
                </p>
                <span className="text-xs text-gray-400 whitespace-nowrap flex-shrink-0">
                  {item.time}
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                {item.description}
              </p>
              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`text-xs font-medium px-2.5 py-0.5 rounded-md ${tag.color}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
