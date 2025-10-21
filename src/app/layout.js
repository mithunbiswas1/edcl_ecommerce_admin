import "@/app/globals.css";
import MainLayout from "@/components/layout/MainLayout";

import { Hanken_Grotesk } from "next/font/google";

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "EDCL - Dashboard",
  description: "EDCL E-commerce Website - Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        cz-shortcut-listen="true"
        className={`antialiased ${hankenGrotesk.className}`}
      >
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
