"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";
import { formatPrice } from "@/data/products";

type Props = {
  product: Product;
  index?: number;
};

export function ProductCard({ product, index = 0 }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.36) }}
      className="min-w-0"
    >
      <Link href={`/product/${product.slug}`} className="group block min-w-0">
        <div className="relative aspect-square overflow-hidden bg-ink">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain transition duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {(product.new || product.featured) && (
            <span className="absolute left-2 top-2 bg-citrus px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-ink uppercase sm:left-3 sm:top-3 sm:px-2 sm:py-1 sm:text-[10px]">
              {product.new ? "New" : "Featured"}
            </span>
          )}
        </div>
        <div className="mt-2.5 space-y-1 sm:mt-3">
          <p className="truncate text-[9px] font-semibold tracking-[0.14em] text-muted uppercase sm:text-[10px] sm:tracking-[0.18em]">
            {product.brand}
          </p>
          <h3
            className="font-display line-clamp-2 text-sm font-bold leading-snug uppercase sm:text-base md:text-lg"
            style={{ fontWeight: 700 }}
          >
            {product.name}
          </h3>
          <p className="text-sm font-medium">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </motion.article>
  );
}
