import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

type Props = {
  products: Product[];
  title?: string;
  subtitle?: string;
};

export function ProductGrid({ products, title, subtitle }: Props) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {(title || subtitle) && (
        <div className="mb-8 max-w-2xl sm:mb-10">
          {title && (
            <h2
              className="font-display text-2xl font-extrabold tracking-tight uppercase sm:text-3xl md:text-4xl"
              style={{ fontWeight: 800 }}
            >
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-2 text-sm leading-relaxed text-muted sm:mt-3 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
      )}
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
