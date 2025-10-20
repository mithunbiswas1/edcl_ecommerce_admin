"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiShoppingCart,
  FiBox,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiBarChart2,
  FiChevronDown,
  FiChevronRight,
  FiGrid,
  FiLayers,
  FiPackage,
  FiUserCheck,
  FiClipboard,
  FiMessageSquare,
} from "react-icons/fi";
import Image from "next/image";

export default function Sidebar({ isOpen }) {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (name) => {
    setOpenMenus((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const menuItems = [
    { name: "Dashboard", icon: FiGrid, href: "/dashboard" },
    {
      name: "Orders",
      icon: FiShoppingCart,
      subItems: [
        { name: "All Orders", href: "/orders/all-orders" },
        { name: "Return Orders", href: "/orders/return-orders" },
      ],
    },
    {
      name: "Products ",
      icon: FiBox,
      subItems: [
        { name: "Product List", href: "/products/list" },
        { name: "Add Product", href: "/products/add" },
        { name: "Product Attributes", href: "/products/attributes" },
      ],
    },
    { name: "Categories", icon: FiPackage, href: "/categories" },
    {
      name: "Sub-categories",
      icon: FiLayers,
      href: "/sub-categories",
    },
    {
      name: "Users",
      icon: FiUsers,
      subItems: [
        { name: "Retailers", href: "/users/retailers" },
        { name: "wholesalers", href: "/users/wholesalers" },
      ],
    },
    { name: "Inventory", icon: FiClipboard, href: "/inventory" },
    { name: "Analytics", icon: FiBarChart2, href: "/analytics" },
    { name: "Reviews", icon: FiMessageSquare, href: "/reviews" },
  ];

  const bottomMenu = [
    { name: "Profile", icon: FiUserCheck, href: "/profile" },
    { name: "Settings", icon: FiSettings, href: "/settings" },
  ];

  return (
    <aside
      className={`${
        isOpen ? "w-53 p-3" : "w-20"
      } bg-white border-r shadow-sm h-screen flex flex-col transition-all duration-300 ease-in-out overflow-y-auto`}
    >
      <div className="py-2.5 border-b border-gray-200">
        <Image
          src="/dd-logo.png"
          alt="Logo"
          height={100}
          width={64}
          className="h-full w-auto"
        />
      </div>

      <nav className="flex-1">
        {menuItems.map((item, i) => (
          <div key={i}>
            {item.subItems ? (
              <button
                onClick={() => toggleMenu(item.name)}
                className={`w-full flex items-center justify-between p-3 mb-1.5 rounded-md text-xs lg:text-sm text-gray-950 transition ${
                  openMenus[item.name]
                    ? "bg-primary-100 "
                    : "hover:bg-primary-50 hover:text-primary"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} />
                  {isOpen && <span className="font-medium">{item.name}</span>}
                </div>
                {isOpen &&
                  (openMenus[item.name] ? (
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
                <item.icon size={18} />
                {isOpen && (
                  <span className="text-xs lg:text-sm font-medium">
                    {item.name}
                  </span>
                )}
              </Link>
            )}

            {/* Submenu */}
            {item.subItems && openMenus[item.name] && isOpen && (
              <div className="ml-6 mt-1 space-y-1">
                {item.subItems.map((sub, j) => (
                  <Link
                    key={j}
                    href={sub.href}
                    className={`block rounded-md text-xs lg:text-sm px-3 py-2  transition ${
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
      <div className="border-t space-y-2">
        {bottomMenu.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className={`flex items-center gap-3 text-gray-700 hover:text-primary transition`}
          >
            <item.icon size={18} />
            {isOpen && <span className="text-sm font-medium">{item.name}</span>}
          </Link>
        ))}

        <button className="flex items-center gap-3 text-red-500 hover:text-red-600 mt-2 w-full">
          <FiLogOut size={18} />
          {isOpen && <span className="text-sm font-medium">Log Out</span>}
        </button>
      </div>
    </aside>
  );
}
