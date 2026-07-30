"use client";

import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/data/products";
import type { ProductCategory } from "@/types/product";

const filters = [
  { id: "all", label: "All" },
  { id: "capsule", label: "Capsule" },
] as const;

type FilterId = (typeof filters)[number]["id"];

export function ShopCatalog() {
  const [filter, setFilter] = useState<FilterId>("all");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? products
        : products.filter((p) => p.category === (filter as ProductCategory)),
    [filter],
  );

  return (
    <>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`border px-4 py-2 text-xs font-bold tracking-wide uppercase ${
                  selected
                    ? "border-ink bg-ink text-bone"
                    : "border-line text-ink hover:border-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
      <ProductGrid
        products={filtered}
        subtitle={
          filtered.length === 0
            ? "No products in this filter yet."
            : `${filtered.length} product${filtered.length === 1 ? "" : "s"}`
        }
      />
    </>
  );
}
