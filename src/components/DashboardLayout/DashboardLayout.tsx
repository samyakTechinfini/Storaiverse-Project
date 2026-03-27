"use client";

import { useState, useEffect } from "react";
import Header from "../HomeLayout/Header/Header";
import Sidebar from "../HomeLayout/Sidebar/Sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsCollapsed(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f1729]">
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      <div
        className={`transition-all duration-300 min-h-screen p-3 ${
          isCollapsed ? "ml-16" : "ml-64"
        }`}
      >
        <div className="min-h-[calc(100vh-1.5rem)] rounded-2xl bg-[#f8fafc] dark:bg-[#0d1526] flex flex-col overflow-hidden shadow-xl">
          <Header isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
          <main className="flex-1 p-6 md:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
