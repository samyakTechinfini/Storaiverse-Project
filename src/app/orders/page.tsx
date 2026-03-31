"use client";

import { StatCard } from "@/components/Home/StatCard/StatCard";
import { Order, OrdersTable } from "@/components/OrdersTable/OrdersTable";
import { useState } from "react";

// ── Sample data
const allOrders: Order[] = [
  {
    id: "#ORD-28492",
    customer: {
      name: "Sarah Miller",
      email: "sarah.m@example.com",
      initials: "SM",
      color: "bg-pink-500",
    },
    bookTitle: "The Quantum Architect's Le...",
    date: "Oct 29, 2023",
    total: "$30",
    payment: "PAID",
    fulfillment: "DELIVERED",
  },
  {
    id: "#ORD-28493",
    customer: {
      name: "James Bennett",
      email: "j.bennett@webmail.com",
      initials: "JB",
      color: "bg-blue-500",
    },
    bookTitle: "Floral Geometry: A Guide...",
    date: "Oct 27, 2023",
    total: "$45",
    payment: "PAID",
    fulfillment: "PENDING",
  },
  {
    id: "#ORD-28493",
    customer: {
      name: "Oscar Wilde",
      email: "oscar@lit.com",
      initials: "OW",
      color: "bg-emerald-500",
    },
    bookTitle: "Lost Echoes of the Void...",
    date: "Oct 26, 2023",
    total: "$58",
    payment: "PAID",
    fulfillment: "SHIPPED",
  },
  {
    id: "#ORD-28493",
    customer: {
      name: "Lena Chen",
      email: "l.chen@studio.io",
      initials: "LC",
      color: "bg-violet-500",
    },
    bookTitle: "Beyond the Iron Veil...",
    date: "Oct 24, 2023",
    total: "$61",
    payment: "PAID",
    fulfillment: "PDF",
  },
  {
    id: "#ORD-28493",
    customer: {
      name: "James Bennett",
      email: "j.bennett@webmail.com",
      initials: "JB",
      color: "bg-blue-500",
    },
    bookTitle: "Floral Geometry: A Guide...",
    date: "Oct 27, 2023",
    total: "$45",
    payment: "PENDING",
    fulfillment: "FAILED",
  },
  {
    id: "#ORD-28493",
    customer: {
      name: "Oscar Wilde",
      email: "oscar@lit.com",
      initials: "OW",
      color: "bg-emerald-500",
    },
    bookTitle: "Lost Echoes of the Void...",
    date: "Oct 26, 2023",
    total: "$58",
    payment: "PAID",
    fulfillment: "PENDING",
  },
];

export default function OrderManagementPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Orders");

  // Client-side filter
  const filtered = allOrders.filter((o) => {
    const matchSearch =
      o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      o.bookTitle.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filter === "All Orders" || o.payment === filter.toUpperCase();

    return matchSearch && matchFilter;
  });

  const handleExport = () => {
    const headers = [
      "ORDER ID,CUSTOMER,EMAIL,BOOK TITLE,DATE,TOTAL,PAYMENT,FULFILLMENT",
    ];
    const rows = filtered.map(
      (o) =>
        `${o.id},"${o.customer.name}","${o.customer.email}","${o.bookTitle}",${o.date},${o.total},${o.payment},${o.fulfillment}`,
    );
    const csv = [...headers, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "orders.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        Order Management
      </h1>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard
          title="Total Orders"
          value="2028"
          trend="up"
          trendValue="+12%"
          icon={
            <svg
              className="w-6 h-6 text-blue-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          }
        />
        <StatCard
          title="Active Orders"
          value="1,405"
          trend="up"
          trendValue="+5%"
          icon={
            <svg
              className="w-6 h-6 text-blue-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          }
        />
        <StatCard
          title="New Orders"
          value="40"
          trend="down"
          trendValue="-2%"
          icon={
            <svg
              className="w-6 h-6 text-blue-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          }
        />
      </div>

      {/* ── Orders Table ── */}
      <OrdersTable
        orders={filtered}
        totalResults={124}
        currentPage={currentPage}
        totalPages={3}
        onPageChange={setCurrentPage}
        onExport={handleExport}
        onSearch={setSearch}
        onFilter={setFilter}
      />
    </div>
  );
} 
