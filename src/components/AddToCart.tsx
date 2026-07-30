"use client";

import { useState } from "react";
import type { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { SizePicker } from "./SizePicker";

type Props = {
  product: Product;
};

export function AddToCart({ product }: Props) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [pulse, setPulse] = useState(false);

  const handleAdd = () => {
    if (!size) return;
    addItem(product.id, size, 1);
    setPulse(true);
    window.setTimeout(() => setPulse(false), 400);
  };

  return (
    <div className="space-y-6">
      {product.sizes.length > 0 && product.sizes[0] !== "One Size" ? (
        <SizePicker sizes={product.sizes} value={size} onChange={setSize} />
      ) : (
        <p className="text-sm text-muted">One size</p>
      )}
      <button
        type="button"
        onClick={handleAdd}
        className={`w-full bg-ink py-4 text-sm font-bold tracking-wide text-bone uppercase transition ${
          pulse ? "scale-[0.98] bg-forest" : ""
        }`}
      >
        Add to Cart
      </button>
    </div>
  );
}
