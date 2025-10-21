export const SidebarData = [
  { name: "Dashboard", icon: "/svg_icon/dashboard.svg", href: "/" },
  {
    name: "Orders",
    icon: "/svg_icon/orders.svg",
    subItems: [
      { name: "All Orders", href: "/orders/all-orders" },
      { name: "Return Orders", href: "/orders/return-orders" },
    ],
  },
  {
    name: "Products",
    icon: "/svg_icon/products.svg",
    subItems: [
      { name: "Product List", href: "/products/list" },
      { name: "Add Product", href: "/products/add" },
      { name: "Product Attributes", href: "/products/attributes" },
    ],
  },
  { name: "Categories", icon: "/svg_icon/categories.svg", href: "/categories" },
  {
    name: "Sub-categories",
    icon: "/svg_icon/sub_categories.svg",
    href: "/sub-categories",
  },
  {
    name: "Users",
    icon: "/svg_icon/users.svg",
    subItems: [
      { name: "Retailers", href: "/users/retailers" },
      { name: "Wholesalers", href: "/users/wholesalers" },
    ],
  },
  { name: "Inventory", icon: "/svg_icon/inventory.svg", href: "/inventory" },
  { name: "Analytics", icon: "/svg_icon/analytics.svg", href: "/analytics" },
  { name: "Reviews", icon: "/svg_icon/reviews.svg", href: "/reviews" },
];

export const bottomSidebarData = [
  { name: "Profile", icon: "/svg_icon/user.svg", href: "/profile" },
  { name: "Settings", icon: "/svg_icon/setting.svg", href: "/settings" },
];
