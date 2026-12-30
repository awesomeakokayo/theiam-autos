import type { Metadata } from "next";
import { InventoryClient } from "@/components/inventory-client";

export const metadata: Metadata = {
  title: "The collection",
  description:
    "Browse curated cars and trucks in stock in Ibadan and new vehicles sourced from China. Filter by origin, price and body type.",
};

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<{
    collection?: string | string[];
    q?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const collection = Array.isArray(params.collection)
    ? params.collection[0]
    : params.collection;
  const query = Array.isArray(params.q) ? params.q[0] : params.q;

  return (
    <InventoryClient
      initialCollection={collection ?? "all"}
      initialQuery={query ?? ""}
    />
  );
}
