"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    lines,
    subtotal,
    setQuantity,
    removeItem,
    itemCount,
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close cart"
            className="fixed inset-0 z-[60] bg-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-bone pt-[env(safe-area-inset-top)] shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-4 sm:px-5">
              <h2
                className="font-display text-xl font-bold uppercase"
                style={{ fontWeight: 700 }}
              >
                Cart ({itemCount})
              </h2>
              <button
                type="button"
                onClick={closeCart}
                className="text-sm font-medium uppercase tracking-wide text-muted hover:text-ink"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <p className="text-muted">Your cart is empty.</p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="bg-ink px-5 py-3 text-sm font-bold tracking-wide text-bone uppercase"
                  >
                    Shop Capsule
                  </Link>
                </div>
              ) : (
                <ul className="space-y-5">
                  {lines.map((line) => (
                    <li
                      key={`${line.productId}-${line.size}`}
                      className="flex gap-4"
                    >
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-ink">
                        <Image
                          src={line.product.images[0]}
                          alt={line.product.name}
                          fill
                          className="object-contain"
                          sizes="80px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className="font-display line-clamp-2 text-sm font-bold leading-snug uppercase"
                          style={{ fontWeight: 700 }}
                        >
                          {line.product.name}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          Size {line.size}
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {formatPrice(line.product.price)}
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex items-center border border-line">
                            <button
                              type="button"
                              className="px-2.5 py-1 text-sm"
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
                              initial={{ scale: 1.25, color: "#1f3d2a" }}
                              animate={{ scale: 1, color: "#0e0e0c" }}
                              className="min-w-6 text-center text-sm font-semibold"
                            >
                              {line.quantity}
                            </motion.span>
                            <button
                              type="button"
                              className="px-2.5 py-1 text-sm"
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
                            onClick={() =>
                              removeItem(line.productId, line.size)
                            }
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-line px-4 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-5">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="mb-2 flex w-full items-center justify-center bg-ink py-3.5 text-sm font-bold tracking-wide text-bone uppercase"
                >
                  View Cart
                </Link>
                <a
                  href="https://angryelephant.net/cart.php"
                  className="flex w-full items-center justify-center bg-citrus py-3.5 text-sm font-bold tracking-wide text-ink uppercase"
                >
                  Checkout
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
