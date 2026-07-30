import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductGrid } from "@/components/ProductGrid";
import {
  formatPrice,
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <div className="pt-24 sm:pt-28">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 pb-8 sm:gap-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="min-w-0 space-y-3">
          {product.images.map((src, i) => (
            <div
              key={src}
              className="relative aspect-square overflow-hidden bg-ink"
            >
              <Image
                src={src}
                alt={`${product.name} image ${i + 1}`}
                fill
                priority={i === 0}
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>

        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            {product.brand}
          </p>
          <h1
            className="font-display mt-3 text-2xl font-extrabold tracking-tight uppercase break-clean sm:text-3xl md:text-4xl"
            style={{ fontWeight: 800 }}
          >
            {product.name}
          </h1>
          <p className="mt-4 text-xl font-semibold">
            {formatPrice(product.price)}
          </p>
          <p className="mt-6 text-sm leading-relaxed text-muted sm:text-base">
            {product.description}
          </p>
          <div className="mt-8">
            <AddToCart product={product} />
          </div>
          <p className="mt-6 text-xs leading-relaxed text-muted">
            A percentage of revenue from each purchase supports organizations
            protecting elephants in Africa.{" "}
            <Link href="/about" className="underline underline-offset-2">
              Learn more
            </Link>
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <ProductGrid products={related} title="You May Also Like" />
      )}
    </div>
  );
}
