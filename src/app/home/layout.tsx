import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fresh Groceries - Home",
  description:
    "Browse exclusive offers, best-selling products, and fresh groceries. Shop by category and get fast delivery.",
  openGraph: {
    title: "Nectar - Fresh Groceries Home",
    description: "Browse exclusive offers and fresh groceries delivered fast.",
  },
};

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
