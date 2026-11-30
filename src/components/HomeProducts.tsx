"use client";

import { products } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { useOnWebsite } from "./Available";

/** Every product that is on the website, as tap-able cards straight under the hero. */
export function HomeProducts() {
  const onWebsite = useOnWebsite();
  const list = products.filter(onWebsite);
  return (
    <div className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${list.length >= 5 ? "xl:grid-cols-5" : "xl:grid-cols-4"}`}>
      {list.map((p) => <ProductCard key={p.slug} product={p} />)}
    </div>
  );
}
