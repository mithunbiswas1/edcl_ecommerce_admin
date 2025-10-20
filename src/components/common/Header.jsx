"use client";
import Image from "next/image";
import { FiMenu, FiBell, FiSearch } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";

export default function Header({ isSidebarOpen, setIsSidebarOpen }) {
  return (
    <header className="flex items-center justify-between border-b bg-white px-4 py-3 shadow-sm">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 text-gray-600 hover:text-gray-900"
        >
          <FiMenu size={20} />
        </button>
        <Image src="/images/logo.png" alt="Logo" width={100} height={40} />
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search your products"
            className="w-64 rounded-lg border border-gray-200 bg-gray-100 pl-9 pr-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-200"
          />
        </div>
        <FiBell
          className="cursor-pointer text-gray-600 hover:text-gray-800"
          size={20}
        />
        <FaRegUserCircle
          className="cursor-pointer text-gray-600 hover:text-gray-800"
          size={24}
        />
      </div>
    </header>
  );
}
