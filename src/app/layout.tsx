import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "نواة — منتجات رقمية مدروسة", template: "%s | نواة" },
  description: "منتجات رقمية مدروسة تساعدك على التركيز والإبداع وتحويل الأفكار إلى خطوات ملموسة.",
  keywords: ["منتجات رقمية", "قوالب", "أدلة رقمية", "نواة"],
  applicationName: "نواة",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "نواة" },
  formatDetection: { telephone: false },
};

import { StoreProvider } from "@/components/store-context";
import { StoreShell } from "@/components/store-shell";
import { InstallApp } from "@/components/install-app";
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body><StoreProvider><StoreShell>{children}</StoreShell><InstallApp /></StoreProvider></body>
    </html>
  );
}
