import type { Metadata } from "next";
import { StoreBrowser } from "@/components/feature/store/StoreBrowser";
import { getProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Store",
  description: "Browse live student deals on tech, study gear, dorm upgrades, food and merch.",
};

export default async function StorePage() {
  const products = await getProducts();
  return (
    <div className="container section">
      <h1 className="page-title">Live deals</h1>
      <StoreBrowser products={products} />
    </div>
  );
}
