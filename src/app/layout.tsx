import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import NavigationWrapper from "@/components/common/NavigationWrapper";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Nectar - Online Grocery Delivery",
    template: "%s | Nectar Grocery",
  },
  description:
    "Get fresh groceries delivered to your door. Shop fruits, vegetables, beverages, dairy, meat, and more with fast delivery.",
  keywords: [
    "grocery",
    "delivery",
    "fresh fruits",
    "vegetables",
    "online shopping",
    "nectar",
  ],
  authors: [{ name: "Nectar" }],
  openGraph: {
    title: "Nectar - Online Grocery Delivery",
    description: "Get fresh groceries delivered to your door.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#53B175",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white font-sans text-dark antialiased">
        <NavigationWrapper />
        {/* Desktop: offset for fixed TopNav (h-16 = 4rem) */}
        <div className="lg:pt-16">{children}</div>
      </body>
    </html>
  );
}
