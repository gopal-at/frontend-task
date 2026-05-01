import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Complete your order with secure checkout. Choose delivery method, payment, and place your grocery order.",
  openGraph: {
    title: "Checkout | Nectar Grocery",
    description: "Complete your grocery order with secure checkout.",
  },
};

export default function CheckoutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
