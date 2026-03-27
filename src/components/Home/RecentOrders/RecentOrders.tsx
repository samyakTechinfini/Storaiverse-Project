import Link from "next/link";

type OrderStatus = "PENDING" | "COMPLETED";

interface Order {
  id: string;
  user: string;
  bookTitle: string;
  amount: string;
  status: OrderStatus;
  date: string;
}

const orders: Order[] = [
  {
    id: "#AB-9402",
    user: "Marcus Aurelius",
    bookTitle: "The Stoic Garden",
    amount: "$30",
    status: "PENDING",
    date: "20-03-2026",
  },
  {
    id: "#AB-9402",
    user: "Sarah Miller",
    bookTitle: "Luminous Core",
    amount: "$40",
    status: "COMPLETED",
    date: "20-03-2026",
  },
  {
    id: "#AB-9402",
    user: "Robert Jd.",
    bookTitle: "Space Adventure",
    amount: "$46",
    status: "PENDING",
    date: "20-03-2026",
  },
  {
    id: "#AB-9402",
    user: "Max Pollen",
    bookTitle: "Magic World",
    amount: "$74",
    status: "COMPLETED",
    date: "20-03-2026",
  },
  {
    id: "#AB-9402",
    user: "Alina Jones",
    bookTitle: "Locater of arena",
    amount: "$38",
    status: "PENDING",
    date: "20-03-2026",
  },
  {
    id: "#AB-9402",
    user: "John Hardy",
    bookTitle: "High Street Romance",
    amount: "$57",
    status: "COMPLETED",
    date: "20-03-2026",
  },
];

const statusStyles: Record<OrderStatus, string> = {
  PENDING:
    "bg-orange-50 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400",
  COMPLETED:
    "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
};

export function RecentOrders() {
  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-white/5">
        <h2 className="text-base font-bold text-gray-900 dark:text-white">
          Recent Orders
        </h2>
        <Link
          href="/orders"
          className="text-sm font-semibold text-blue-500 hover:text-blue-600 transition-colors"
        >
          View All
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 dark:border-white/5">
              {[
                "ORDER ID",
                "USER",
                "BOOK TITLE",
                "AMOUNT",
                "STATUS",
                "DATE",
              ].map((col) => (
                <th
                  key={col}
                  className="px-6 py-3 text-left text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-white/5">
            {orders.map((order, idx) => (
              <tr
                key={idx}
                className="hover:bg-gray-50/60 dark:hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-6 py-4 text-sm font-semibold text-blue-500 whitespace-nowrap">
                  {order.id}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-800 dark:text-gray-200 whitespace-nowrap">
                  {order.user}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                  {order.bookTitle}
                </td>
                <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white whitespace-nowrap">
                  {order.amount}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-block text-xs font-semibold px-3 py-1 rounded-md tracking-wide ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-400 dark:text-gray-500 whitespace-nowrap">
                  {order.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
