import type { Metadata } from "next";
import productsData from "@/data/products.json";

/**
 * Dynamic metadata for /category/[id].
 * Reads category data to generate SEO-friendly title.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const category = (productsData.categories as { id: string; name: string }[])
    .find((c) => c.id === id);

  const categoryName = category?.name ?? id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    title: categoryName,
    description: `Browse ${categoryName.toLowerCase()} — fresh groceries delivered to your door.`,
    openGraph: {
      title: `${categoryName} | Nectar Grocery`,
      description: `Shop ${categoryName.toLowerCase()} with fast delivery.`,
    },
  };
}

export default function CategoryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
