"use client";
import Image from "next/image";
import { FiMenu, FiBell, FiSearch } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";
import { SidebarData, bottomSidebarData } from "@/data/SidebarData";
import { usePathname } from "next/navigation";

export default function Header({ isSidebarOpen, setIsSidebarOpen }) {
  const pathname = usePathname();

  // Find active page name
  const findActiveName = () => {
    for (const item of SidebarData) {
      if (item.href === pathname) return item.name;
      if (item.subItems) {
        const sub = item.subItems.find((s) => s.href === pathname);
        if (sub) return sub.name;
      }
    }
    const bottom = bottomSidebarData.find((b) => b.href === pathname);
    if (bottom) return bottom.name;
    return "Active Page Name";
  };

  const activePage = findActiveName();

  return (
    <div className="flex w-full bg-white">
      <div
        className={`flex items-center bg-white border-b border-gray-200 transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "w-[187px] mx-3" : "w-[55px]"
        }`}
      >
        <Image
          src="/dd-logo.png"
          alt="Logo"
          height={64}
          width={100}
          className="h-8 w-auto"
        />
      </div>

      <header className="flex items-center justify-between bg-white px-4 py-3 flex-1 border-b border-l border-l-gray-200 border-b-gray-100">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 text-gray-600 hover:text-gray-900"
          >
            <FiMenu size={20} />
          </button>

          <h5 className="text-base font-medium">{activePage}</h5>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search your products"
              className="w-60 lg:w-80 2xl:w-96 rounded-2xl border border-gray-200 pl-3 pr-9 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
            />

            <Image
              src="/svg_icon/search.svg"
              alt="Search"
              width={20}
              height={20}
              className="absolute right-3 top-2"
            />
          </div>
          <Image
            src="/svg_icon/notification.svg"
            alt="Notification"
            width={28}
            height={28}
            className="cursor-pointer"
          />

          <div className="border-l border-gray-500   h-6"></div>

          <FaRegUserCircle
            className="cursor-pointer text-gray-600 hover:text-gray-800"
            size={28}
          />
        </div>
      </header>
    </div>
  );
}
