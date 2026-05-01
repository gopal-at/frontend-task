import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Failed",
  description: "Your order could not be processed. Please try again.",
};

export default function OrderFailureLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
