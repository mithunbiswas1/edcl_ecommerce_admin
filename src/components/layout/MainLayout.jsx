"use client";
import { useState, useEffect } from "react";
import Sidebar from "@/components/common/Sidebar";
import Header from "@/components/common/Header";

export default function MainLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false); // <-- add mounted flag

  useEffect(() => {
    setMounted(true); // Only after client mount
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      {/* Header */}
      <Header
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      {/* Body */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Render drawer only on client */}
        {mounted && (
          <>
            <div
              className={`fixed inset-0 z-50 bg-black/30 transition-opacity lg:hidden ${
                isSidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"
              }`}
              onClick={() => setIsSidebarOpen(false)}
            />
            <Sidebar
              isOpen={isSidebarOpen}
              className={`fixed top-0 left-0 min-h-full z-50 transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            />
          </>
        )}

        <main className="flex-1 m-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
