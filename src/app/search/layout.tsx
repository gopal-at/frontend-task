import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search Products",
  description:
    "Search our grocery catalog. Find fresh fruits, vegetables, dairy, beverages, and more.",
  openGraph: {
    title: "Search Products | Nectar Grocery",
    description: "Search the full grocery catalog.",
  },
};

export default function SearchLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
