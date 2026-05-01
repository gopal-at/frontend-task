import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Favourites",
  description:
    "View and manage your favourite grocery items. Add them all to cart with one tap.",
  openGraph: {
    title: "Favourites | Nectar Grocery",
    description: "Your favourite grocery items in one place.",
  },
};

export default function FavoritesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
