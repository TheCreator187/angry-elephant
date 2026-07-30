"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/shop", label: "Capsule" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const solid = !isHome || scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
        solid ? "bg-bone/95 text-ink backdrop-blur-md" : "bg-transparent text-bone"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        <button
          type="button"
          className="flex w-10 shrink-0 flex-col items-start gap-1.5 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span
            className={`block h-0.5 w-6 origin-center transition ${
              solid ? "bg-ink" : "bg-bone"
            } ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 transition ${
              solid ? "bg-ink" : "bg-bone"
            } ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 origin-center transition ${
              solid ? "bg-ink" : "bg-bone"
            } ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>

        <Link
          href="/"
          className="min-w-0 flex-1 truncate text-center font-display text-[0.95rem] font-extrabold tracking-tight sm:text-xl md:flex-none md:text-left md:text-2xl"
          style={{ fontWeight: 800 }}
        >
          ANGRY ELEPHANT
        </Link>

        <nav className="hidden items-center gap-6 md:flex md:flex-1 md:justify-center lg:gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide uppercase ${
                pathname.startsWith(link.href)
                  ? "opacity-100"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={openCart}
          className="shrink-0 text-sm font-medium tracking-wide uppercase"
          aria-label={`Open cart, ${itemCount} items`}
        >
          Cart
          <span
            className={`ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-sm px-1 text-xs font-bold ${
              solid ? "bg-ink text-citrus" : "bg-citrus text-ink"
            }`}
          >
            {itemCount}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="border-t border-line bg-bone text-ink md:hidden"
          >
            <nav className="flex max-h-[calc(100svh-4rem-env(safe-area-inset-top))] flex-col overflow-y-auto px-4 py-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="font-display border-b border-line py-4 text-xl font-bold uppercase sm:text-2xl"
                  style={{ fontWeight: 700 }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/cart"
                onClick={closeMenu}
                className="font-display py-4 text-xl font-bold uppercase sm:text-2xl"
                style={{ fontWeight: 700 }}
              >
                Cart ({itemCount})
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
