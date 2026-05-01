import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Cart",
  description:
    "Review your cart items, adjust quantities, and proceed to checkout for fast grocery delivery.",
  openGraph: {
    title: "My Cart | Nectar Grocery",
    description: "Review items and proceed to checkout.",
  },
};

export default function CartLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
