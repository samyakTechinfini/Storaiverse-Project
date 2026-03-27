"use client";

import Link from "next/link";
import { useState } from "react";

export type PaymentStatus = "PAID" | "PENDING" | "FAILED";
export type FulfillmentStatus =
  | "DELIVERED"
  | "PENDING"
  | "SHIPPED"
  | "PDF"
  | "FAILED";

export interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    initials: string;
    color: string; // tailwind bg class
  };
  bookTitle: string;
  date: string;
  total: string;
  payment: PaymentStatus;
  fulfillment: FulfillmentStatus;
}

const paymentStyles: Record<PaymentStatus, string> = {
  PAID: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  PENDING:
    "bg-orange-50 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400",
  FAILED: "bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400",
};

const fulfillmentStyles: Record<FulfillmentStatus, string> = {
  DELIVERED:
    "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  SHIPPED: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  PENDING:
    "bg-orange-50 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400",
  PDF: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  FAILED: "bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400",
};

interface OrdersTableProps {
  orders: Order[];
  totalResults?: number;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onExport?: () => void;
  onSearch?: (q: string) => void;
  onFilter?: (filter: string) => void;
}

export function OrdersTable({
  orders,
  totalResults = 124,
  currentPage = 1,
  totalPages = 3,
  onPageChange,
  onExport,
  onSearch,
  onFilter,
}: OrdersTableProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Orders");
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  const filterOptions = ["All Orders", "Paid", "Pending", "Failed"];

  const handleSearch = (v: string) => {
    setSearch(v);
    onSearch?.(v);
  };

  const handleFilter = (v: string) => {
    setFilter(v);
    onFilter?.(v);
  };

  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 overflow-hidden">
      {/* ── Toolbar ── */}
      <div className="flex flex-wrap items-center gap-3 px-6 py-4 border-b border-gray-100 dark:border-white/5">
        {/* Search */}
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search..."
            className="w-full pl-4 pr-10 py-2 text-sm rounded-lg border border-gray-200 dark:border-white/10
              bg-white dark:bg-white/5 text-gray-800 dark:text-gray-200
              placeholder-gray-400 dark:placeholder-gray-500
              focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition"
          />
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Filter dropdown */}
        <div className="relative">
          <select
            value={filter}
            onChange={(e) => handleFilter(e.target.value)}
            className="appearance-none pl-4 pr-8 py-2 text-sm rounded-lg border border-gray-200 dark:border-white/10
              bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300
              focus:outline-none focus:ring-2 focus:ring-blue-500/40 cursor-pointer transition"
          >
            {filterOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <svg
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Export CSV */}
        <button
          onClick={onExport}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white
            bg-blue-600 hover:bg-blue-700 active:bg-blue-800
            rounded-lg transition-colors shadow-sm shadow-blue-500/20"
        >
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
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Export CSV
        </button>
      </div>

      {/* ── Table header label ── */}
      <div className="px-6 pt-5 pb-2">
        <h2 className="text-base font-bold text-gray-900 dark:text-white">
          Orders
        </h2>
        <p className="text-xs text-gray-400 mt-0.5">
          Manage and track your latest customer purchases.
        </p>
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-y border-gray-100 dark:border-white/5">
              {[
                "ORDER ID",
                "CUSTOMER",
                "BOOK TITLE",
                "DATE",
                "TOTAL",
                "PAYMENT",
                "FULFILLMENT",
                "ACTIONS",
              ].map((col) => (
                <th
                  key={col}
                  className="px-5 py-3 text-left text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider whitespace-nowrap"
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
                {/* Order ID */}
                <td className="px-5 py-4 text-sm font-semibold text-blue-500 whitespace-nowrap">
                  <Link
                    href={`/orders/${order.id.replace("#", "")}`}
                    className="hover:underline hover:text-blue-600 transition-colors"
                  >
                    {order.id}
                  </Link>
                </td>

                {/* Customer */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${order.customer.color}`}
                    >
                      {order.customer.initials}
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/users/${order.customer.name.toLowerCase().replace(/\s+/g, "-")}`}
                        className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                      >
                        {order.customer.name}
                      </Link>
                      <p className="text-xs text-gray-400 truncate">
                        {order.customer.email}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Book Title */}
                <td className="px-5 py-4 text-sm text-gray-500 dark:text-gray-400 max-w-[140px]">
                  <span className="line-clamp-2 leading-snug">
                    {order.bookTitle}
                  </span>
                </td>

                {/* Date */}
                <td className="px-5 py-4 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                  {order.date}
                </td>

                {/* Total */}
                <td className="px-5 py-4 text-sm font-bold text-gray-900 dark:text-white whitespace-nowrap">
                  {order.total}
                </td>

                {/* Payment badge */}
                <td className="px-5 py-4 whitespace-nowrap">
                  <span
                    className={`inline-block text-xs font-semibold px-3 py-1 rounded-md tracking-wide ${paymentStyles[order.payment]}`}
                  >
                    {order.payment}
                  </span>
                </td>

                {/* Fulfillment badge */}
                <td className="px-5 py-4 whitespace-nowrap">
                  <span
                    className={`inline-block text-xs font-semibold px-3 py-1 rounded-md tracking-wide ${fulfillmentStyles[order.fulfillment]}`}
                  >
                    {order.fulfillment}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="relative">
                    <button
                      onClick={() => setOpenMenu(openMenu === idx ? null : idx)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 7a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 7a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" />
                      </svg>
                    </button>
                    {openMenu === idx && (
                      <div className="absolute right-0 z-10 mt-1 w-40 bg-white dark:bg-[#1e293b] rounded-xl shadow-lg border border-gray-100 dark:border-white/10 py-1 text-sm">
                        {["View Details", "Edit Order", "Delete Order"].map(
                          (action) => (
                            <button
                              key={action}
                              onClick={() => setOpenMenu(null)}
                              className={`w-full text-left px-4 py-2 transition-colors
                              ${
                                action === "Delete Order"
                                  ? "text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5"
                              }`}
                            >
                              {action}
                            </button>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ── */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 dark:border-white/5">
        <p className="text-sm text-gray-400 dark:text-gray-500">
          Showing 1 to 5 of {totalResults} results
        </p>
        <div className="flex items-center gap-1">
          {/* Prev */}
          <button
            onClick={() => onPageChange?.(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Page numbers */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange?.(page)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors
                ${
                  page === currentPage
                    ? "bg-blue-600 text-white shadow shadow-blue-500/20"
                    : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10"
                }`}
            >
              {page}
            </button>
          ))}

          {/* Next */}
          <button
            onClick={() =>
              onPageChange?.(Math.min(totalPages, currentPage + 1))
            }
            disabled={currentPage === totalPages}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
