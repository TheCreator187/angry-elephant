import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop Capsule",
  description:
    "Browse the Angry Elephant Street Sage Capsule — six colorways, $45 each.",
};

export default function ShopPage() {
  return (
    <div className="pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1
          className="font-display text-3xl font-extrabold tracking-tight uppercase sm:text-4xl md:text-5xl"
          style={{ fontWeight: 800 }}
        >
          Shop
        </h1>
        <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">
          Street Sage capsule — six colorways, $45 each. Wear the movement.
        </p>
      </div>
      <ShopCatalog />
    </div>
  );
}
