import type { Metadata } from "next";
import productsData from "@/data/products.json";

/**
 * Dynamic metadata for /product/[id].
 * Reads product data at build/request time to generate
 * SEO-friendly title and description.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const product = (productsData.products as { id: string; name: string; description: string; price: number }[])
    .find((p) => p.id === id);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | Nectar Grocery`,
      description: `${product.description} — $${product.price.toFixed(2)}`,
      type: "website",
    },
  };
}

export default function ProductLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
