"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { withBase } from "@/lib/basePath";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink text-bone">
      <Image
        src={withBase("/art/hero.webp")}
        alt="African bull elephant at golden hour — Angry Elephant Clothing"
        fill
        priority
        className="object-cover object-[68%_35%] sm:object-[center_35%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20 sm:via-ink/55 sm:to-ink/15" />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-end px-4 pb-[max(4rem,calc(2rem+env(safe-area-inset-bottom)))] pt-28 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 max-w-3xl"
        >
          <p
            className="font-display text-[clamp(2.5rem,11vw,8rem)] leading-[0.9] font-extrabold tracking-tight uppercase break-clean"
            style={{ fontWeight: 800 }}
          >
            Angry
            <br />
            Elephant
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-bone/85 sm:mt-6 sm:text-base md:text-lg">
            Purpose-driven streetwear. Take a stand against elephant poaching.
          </p>
          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <Link
              href="/shop"
              className="inline-flex w-full items-center justify-center bg-citrus px-6 py-3.5 text-center text-sm font-bold tracking-wide text-ink uppercase sm:w-auto"
            >
              Shop Capsule
            </Link>
            <Link
              href="/about"
              className="inline-flex w-full items-center justify-center border border-bone/40 px-6 py-3.5 text-center text-sm font-bold tracking-wide text-bone uppercase hover:border-bone hover:bg-bone/10 sm:w-auto"
            >
              Our Mission
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
