"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import Image from "next/image";
import { SidebarData, bottomSidebarData } from "@/data/SidebarData";

export default function Sidebar({ isOpen, className = "" }) {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (name) => {
    setOpenMenus((prev) => {
      const isOpen = prev[name];
      return isOpen ? {} : { [name]: true };
    });
  };

  return (
    <aside
      className={`${
        isOpen ? "w-53 p-3 " : "w-14 py-3 px-1"
      } bg-white border-r border-gray-200 flex flex-col  overflow-y-auto pb-4 transition-all duration-300 ease-in-out ${className}`}
    >
      <nav className="flex-1">
        {SidebarData.map((item, i) => (
          <div key={i}>
            {item.subItems ? (
              <button
                onClick={() => toggleMenu(item.name)}
                className={`w-full flex items-center justify-between p-3 mb-1.5 rounded-md text-xs lg:text-sm text-gray-950 transition ${
                  openMenus[item.name] ||
                  item.subItems.some((sub) => pathname === sub.href)
                    ? "bg-primary-100"
                    : "hover:bg-primary-50 hover:text-primary group"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={item.icon}
                    alt={item.name}
                    width={20}
                    height={20}
                    className="size-5 object-contain"
                  />
                  {isOpen && (
                    <span className="font-medium whitespace-nowrap">
                      {item.name}
                    </span>
                  )}
                </div>
                {isOpen &&
                  (openMenus[item.name] ||
                  item.subItems?.some((sub) => pathname === sub.href) ? (
                    <FiChevronDown size={18} />
                  ) : (
                    <FiChevronRight size={18} />
                  ))}
              </button>
            ) : (
              <Link
                href={item.href}
                className={`flex items-center gap-3 text-xs lg:text-sm rounded-md p-3 transition ${
                  pathname === item.href
                    ? "bg-primary text-white"
                    : "text-gray-950 hover:bg-primary-50 hover:text-primary"
                }`}
              >
                <Image
                  src={item.icon}
                  alt={item.name}
                  width={20}
                  height={20}
                  className={
                    pathname === item.href ? "invert brightness-0" : ""
                  }
                />
                {isOpen && (
                  <span className="text-xs lg:text-sm font-medium whitespace-nowrap">
                    {item.name}
                  </span>
                )}
              </Link>
            )}

            {/* Submenu */}
            {item.subItems && isOpen && (
              <div
                className={`ml-6 mt-1 space-y-1 border-l border-gray-200 pl-3 overflow-hidden transition-all duration-300 ease-in-out ${
                  openMenus[item.name] ||
                  item.subItems.some((sub) => pathname === sub.href)
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                {item.subItems.map((sub, j) => (
                  <Link
                    key={j}
                    href={sub.href}
                    className={`block rounded-md text-xs lg:text-sm px-3 py-2 transition ${
                      pathname === sub.href
                        ? "bg-primary font-bold text-white"
                        : "text-gray-700 hover:bg-primary-50 hover:text-primary"
                    }`}
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom Links */}
      <div className="">
        {bottomSidebarData.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className={`flex items-center gap-3 text-xs lg:text-sm rounded-md p-3 transition ${
              pathname === item.href
                ? "bg-primary text-white"
                : "text-gray-950 hover:bg-primary-50 hover:text-primary"
            }`}
          >
            <Image
              src={item.icon}
              alt={item.name}
              width={20}
              height={20}
              className={
                pathname === item.href
                  ? "invert brightness-0"
                  : "object-contain"
              }
            />
            {isOpen && (
              <span className="text-xs lg:text-sm font-medium whitespace-nowrap">
                {item.name}
              </span>
            )}
          </Link>
        ))}

        <button className="flex items-center gap-3 text-red-500 hover:text-red-600 mt-2 w-full p-2 rounded-md">
          <Image
            src="/svg_icon/logout.svg"
            alt="Logout"
            width={20}
            height={20}
          />
          {isOpen && <span className="text-sm font-medium">Log Out</span>}
        </button>
      </div>
    </aside>
  );
}
