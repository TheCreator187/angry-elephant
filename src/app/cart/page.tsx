"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";

export default function CartPage() {
  const { lines, subtotal, setQuantity, removeItem, itemCount } = useCart();

  return (
    <div className="pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <h1
          className="font-display text-3xl font-extrabold tracking-tight uppercase sm:text-4xl md:text-5xl"
          style={{ fontWeight: 800 }}
        >
          Cart
        </h1>

        {lines.length === 0 ? (
          <div className="mt-12 max-w-md sm:mt-16">
            <p className="text-muted">Your cart is empty.</p>
            <Link
              href="/shop"
              className="mt-6 inline-flex w-full items-center justify-center bg-ink px-6 py-3.5 text-sm font-bold tracking-wide text-bone uppercase sm:w-auto"
            >
              Shop Capsule
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-12">
            <ul className="min-w-0 space-y-6 sm:space-y-8 lg:col-span-8">
              {lines.map((line) => (
                <li
                  key={`${line.productId}-${line.size}`}
                  className="flex gap-3 border-b border-line pb-6 sm:gap-6 sm:pb-8"
                >
                  <Link
                    href={`/product/${line.product.slug}`}
                    className="relative h-28 w-24 shrink-0 overflow-hidden bg-ink sm:h-40 sm:w-32"
                  >
                    <Image
                      src={line.product.images[0]}
                      alt={line.product.name}
                      fill
                      className="object-contain"
                      sizes="128px"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <Link
                        href={`/product/${line.product.slug}`}
                        className="font-display text-base font-bold uppercase hover:opacity-70 sm:text-lg"
                        style={{ fontWeight: 700 }}
                      >
                        {line.product.name}
                      </Link>
                      <p className="shrink-0 text-sm font-semibold sm:hidden">
                        {formatPrice(line.product.price * line.quantity)}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-muted">Size {line.size}</p>
                    <p className="mt-2 font-medium">
                      {formatPrice(line.product.price)}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4">
                      <div className="flex items-center border border-line">
                        <button
                          type="button"
                          className="px-3 py-1.5"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            setQuantity(
                              line.productId,
                              line.size,
                              line.quantity - 1,
                            )
                          }
                        >
                          −
                        </button>
                        <motion.span
                          key={line.quantity}
                          initial={{ scale: 1.2 }}
                          animate={{ scale: 1 }}
                          className="min-w-8 text-center text-sm font-semibold"
                        >
                          {line.quantity}
                        </motion.span>
                        <button
                          type="button"
                          className="px-3 py-1.5"
                          aria-label="Increase quantity"
                          onClick={() =>
                            setQuantity(
                              line.productId,
                              line.size,
                              line.quantity + 1,
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="text-xs text-muted underline hover:text-ink"
                        onClick={() => removeItem(line.productId, line.size)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="hidden shrink-0 text-right font-semibold sm:block">
                    {formatPrice(line.product.price * line.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <aside className="lg:col-span-4">
              <div className="border border-line bg-white/40 p-5 sm:sticky sm:top-28 sm:p-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                  Summary · {itemCount} item{itemCount === 1 ? "" : "s"}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="text-lg font-semibold">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="mt-3 text-xs text-muted">
                  Shipping and taxes calculated at checkout.
                </p>
                <a
                  href="https://angryelephant.net/cart.php"
                  className="mt-6 flex w-full items-center justify-center bg-citrus py-4 text-sm font-bold tracking-wide text-ink uppercase"
                >
                  Checkout
                </a>
                <Link
                  href="/shop"
                  className="mt-3 flex w-full items-center justify-center border border-ink py-4 text-sm font-bold tracking-wide uppercase"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
