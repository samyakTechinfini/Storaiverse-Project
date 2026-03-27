"use client";

import ActionButton from "@/components/UsersTable/ActionButton";
import Link from "next/link";

// ── Types ─────────────────────────────────────────────────────────────────────
type BookStatus = "READY" | "DRAFT" | "FAILED" | "PENDING";
type OrderPaymentStatus = "PAID" | "FAILED" | "COMPLETED" | "PENDING";

interface UserBook {
  title: string;
  status: BookStatus;
  format: "PDF" | "PRINT";
  date: string;
}

interface UserOrder {
  id: string;
  bookTitle: string;
  amount: string;
  paymentStatus: OrderPaymentStatus;
  date: string;
}

// ── Style maps ────────────────────────────────────────────────────────────────
const bookStatusStyles: Record<BookStatus, string> = {
  READY:
    "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  DRAFT: "bg-blue-50 text-blue-500 dark:bg-blue-500/10 dark:text-blue-400",
  FAILED: "bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400",
  PENDING:
    "bg-orange-50 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400",
};

const formatStyles =
  "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300";

const orderPaymentStyles: Record<OrderPaymentStatus, string> = {
  PAID: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  COMPLETED:
    "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  FAILED: "bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400",
  PENDING:
    "bg-orange-50 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400",
};

// ── Sample data ───────────────────────────────────────────────────────────────
const user = {
  name: "Sarah Miller",
  email: "sarah.m@example.com",
  initials: "SM",
  color: "bg-blue-100 text-blue-600",
  status: "ACTIVE" as const,
  books: 4,
  totalOrders: 2,
  totalSpent: "$56",
  userId: "USR-001",
  joined: "20-03-2026",
  lastLogin: "26-03-2026",
};

const userBooks: UserBook[] = [
  {
    title: "The Stoic Garden",
    status: "READY",
    format: "PDF",
    date: "20-03-2026",
  },
  {
    title: "Luminous Core",
    status: "DRAFT",
    format: "PRINT",
    date: "20-03-2026",
  },
  {
    title: "Space Adventure",
    status: "FAILED",
    format: "PDF",
    date: "20-03-2026",
  },
  {
    title: "Magic World",
    status: "PENDING",
    format: "PRINT",
    date: "20-03-2026",
  },
];

const userOrders: UserOrder[] = [
  {
    id: "#AB-9402",
    bookTitle: "The Stoic Garden",
    amount: "$30",
    paymentStatus: "PAID",
    date: "20-03-2026",
  },
  {
    id: "#AB-9402",
    bookTitle: "Luminous Core",
    amount: "$40",
    paymentStatus: "PAID",
    date: "20-03-2026",
  },
  {
    id: "#AB-9402",
    bookTitle: "Space Adventure",
    amount: "$46",
    paymentStatus: "FAILED",
    date: "20-03-2026",
  },
  {
    id: "#AB-9402",
    bookTitle: "Magic World",
    amount: "$74",
    paymentStatus: "COMPLETED",
    date: "20-03-2026",
  },
  {
    id: "#AB-9402",
    bookTitle: "Locater of arena",
    amount: "$38",
    paymentStatus: "PAID",
    date: "20-03-2026",
  },
];

// ── Page ──────────────────────────────────────────────────────────────────────
export default function UserProfilePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        {user.name} Profile
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {/* ── LEFT COLUMN ── */}
        <div className="lg:col-span-2 space-y-5">
          {/* Profile card */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5">
            {/* Avatar + name */}
            <div className="flex items-center gap-4 mb-6">
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0 ${user.color}`}
              >
                {user.initials}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    {user.name}
                  </h2>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                    {user.status}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mt-0.5">{user.email}</p>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 divide-x divide-gray-100 dark:divide-white/5 border border-gray-100 dark:border-white/5 rounded-xl overflow-hidden">
              <div className="px-5 py-4">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {user.books}
                </p>
                <p className="text-xs text-gray-400 uppercase tracking-wider mt-0.5">
                  Books
                </p>
              </div>
              <div className="px-5 py-4">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {user.totalOrders}
                </p>
                <p className="text-xs text-gray-400 uppercase tracking-wider mt-0.5">
                  Total Orders
                </p>
              </div>
              <div className="px-5 py-4">
                <p className="text-2xl font-bold text-emerald-500">
                  {user.totalSpent}
                </p>
                <p className="text-xs text-gray-400 uppercase tracking-wider mt-0.5">
                  Total Spent
                </p>
              </div>
            </div>
          </div>

          {/* ── Books mini-table ── */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-white/5">
              <h3 className="text-base font-bold text-gray-900 dark:text-white">
                Books
              </h3>
              <Link
                href="#"
                className="text-sm font-semibold text-blue-500 hover:text-blue-600 transition-colors"
              >
                View All
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-white/5">
                    {["BOOKS", "STATUS", "FORMAT", "DATE"].map((col) => (
                      <th
                        key={col}
                        className="px-6 py-3 text-left text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-white/5">
                  {userBooks.map((book, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-gray-50/60 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-6 py-3.5 text-sm text-gray-700 dark:text-gray-200 font-medium">
                        {book.title}
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-md ${bookStatusStyles[book.status]}`}
                        >
                          {book.status}
                        </span>
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-md ${formatStyles}`}
                        >
                          {book.format}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-sm text-gray-400 whitespace-nowrap">
                        {book.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Orders mini-table ── */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-white/5">
              <h3 className="text-base font-bold text-gray-900 dark:text-white">
                Orders
              </h3>
              <Link
                href="/orders"
                className="text-sm font-semibold text-blue-500 hover:text-blue-600 transition-colors"
              >
                View All
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-white/5">
                    {[
                      "ORDER ID",
                      "BOOK TITLE",
                      "AMOUNT",
                      "PAYMENT STATUS",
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
                  {userOrders.map((order, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-gray-50/60 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-6 py-3.5 text-sm font-semibold text-blue-500 whitespace-nowrap">
                        {order.id}
                      </td>
                      <td className="px-6 py-3.5 text-sm text-gray-500 dark:text-gray-400">
                        {order.bookTitle}
                      </td>
                      <td className="px-6 py-3.5 text-sm font-bold text-gray-900 dark:text-white whitespace-nowrap">
                        {order.amount}
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-md ${orderPaymentStyles[order.paymentStatus]}`}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-sm text-gray-400 whitespace-nowrap">
                        {order.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="space-y-5">
          {/* Account Info card */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
              Account Info
            </p>
            <div className="space-y-4">
              {[
                { label: "User ID", value: user.userId, highlight: false },
                { label: "Name", value: user.name, highlight: true },
                { label: "Email", value: user.email, highlight: false },
                { label: "Joined", value: user.joined, highlight: false },
                {
                  label: "Last Login",
                  value: user.lastLogin,
                  highlight: false,
                },
              ].map(({ label, value, highlight }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-sm text-gray-400 dark:text-gray-500 flex-shrink-0">
                    {label}
                  </span>
                  <span
                    className={`text-sm font-semibold text-right truncate
                    ${highlight ? "text-blue-500" : "text-gray-800 dark:text-gray-100"}`}
                  >
                    {value}
                  </span>
                </div>
              ))}
              {/* Status row */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-gray-400 dark:text-gray-500">
                  Status
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                  ACTIVE
                </span>
              </div>
            </div>
          </div>

          {/* Actions card */}
          <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-white/5">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
              Actions
            </p>
            <div className="space-y-2.5">
              <ActionButton
                label="Suspend Account"
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                    />
                  </svg>
                }
              />
              <ActionButton
                label="Reset Password"
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                }
              />
              <ActionButton
                label="Send Email"
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                }
              />
              <ActionButton
                label="Delete Account"
                danger
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
