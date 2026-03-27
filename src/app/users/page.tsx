"use client";

import { StatCard } from "@/components/Home/StatCard/StatCard";
import { UsersTable } from "@/components/UsersTable/UsersTable";
import { useState } from "react";

interface User {
  name: string;
  email: string;
  initials: string;
  color: string;
  joinedDate: string;
  books: number;
  orders: number;
  spent: string;
  status: string;
}

const allUsers: User[] = [
  {
    name: "Sarah Miller",
    email: "sarah.m@example.com",
    initials: "SM",
    color: "bg-pink-500",
    joinedDate: "Aug 29, 2023",
    books: 4,
    orders: 2,
    spent: "$56",
    status: "ACTIVE",
  },
  {
    name: "James Bennett",
    email: "j.bennett@webmail.com",
    initials: "JB",
    color: "bg-blue-500",
    joinedDate: "Jul 27, 2023",
    books: 3,
    orders: 3,
    spent: "$125",
    status: "ACTIVE",
  },
  {
    name: "Oscar Wilde",
    email: "oscar@lit.com",
    initials: "OW",
    color: "bg-emerald-500",
    joinedDate: "Apr 26, 2023",
    books: 4,
    orders: 4,
    spent: "$158",
    status: "ACTIVE",
  },
  {
    name: "Lena Chen",
    email: "lchen@studio.io",
    initials: "LC",
    color: "bg-violet-500",
    joinedDate: "Mar 24, 2023",
    books: 1,
    orders: 1,
    spent: "$61",
    status: "ACTIVE",
  },
  {
    name: "James Bennett",
    email: "j.bennett@webmail.com",
    initials: "JB",
    color: "bg-blue-500",
    joinedDate: "Feb 22, 2023",
    books: 4,
    orders: 4,
    spent: "$214",
    status: "SUSPENDED",
  },
  {
    name: "Oscar Wilde",
    email: "oscar@lit.com",
    initials: "OW",
    color: "bg-emerald-500",
    joinedDate: "Jan 20, 2026",
    books: 6,
    orders: 6,
    spent: "$258",
    status: "ACTIVE",
  },
];

export default function UsersPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Orders");

  const filtered = allUsers.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filter === "All Orders" || u.status === filter.toUpperCase();

    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        Users
      </h1>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard
          title="Total Users"
          value="2,021"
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
          title="Active Users"
          value="1,984"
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
                d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
        />
        <StatCard
          title="Suspended"
          value="37"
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
                d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
              />
            </svg>
          }
        />
      </div>

      {/* ── Users Table ── */}
      <UsersTable
        users={filtered}
        totalResults={124}
        currentPage={currentPage}
        totalPages={3}
        onPageChange={setCurrentPage}
        onSearch={setSearch}
        onFilter={setFilter}
      />
    </div>
  );
}
