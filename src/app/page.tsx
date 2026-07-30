import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { MissionBlock } from "@/components/MissionBlock";
import { JournalTeaser } from "@/components/JournalTeaser";
import { products } from "@/data/products";

export default function HomePage() {
  const featured = products.filter((p) => p.featured);
  const popular = products.filter((p) => p.popular);

  return (
    <>
      <Hero />

      <section className="border-b border-line bg-bone">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-10 lg:px-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-muted uppercase">
              Capsule
            </p>
            <p
              className="font-display mt-1 text-2xl font-bold uppercase sm:text-3xl"
              style={{ fontWeight: 700 }}
            >
              Street Sage · $45
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex w-full items-center justify-center border border-ink px-5 py-3 text-xs font-bold tracking-wide uppercase hover:bg-ink hover:text-bone sm:w-auto"
          >
            View Capsule
          </Link>
        </div>
      </section>

      <ProductGrid
        products={products}
        title="Street Sage Capsule"
        subtitle="Organic cotton creator tees — Global Explorer graphic, six colorways, $45 each."
      />

      <ProductGrid
        products={featured}
        title="Featured Colorways"
        subtitle="Pick your shade. Same mission on every drop."
      />

      <MissionBlock />

      <ProductGrid
        products={popular}
        title="Most Popular"
        subtitle="The colorways the movement wears on repeat."
      />

      <JournalTeaser />
    </>
  );
}
