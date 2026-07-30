import Image from "next/image";
import Link from "next/link";
import { withBase } from "@/lib/basePath";

export function MissionBlock() {
  return (
    <section className="bg-forest text-bone">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 sm:gap-10 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-28">
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-[16/10]">
          <Image
            src={withBase("/art/hero.webp")}
            alt="African bull elephant — the cause behind Angry Elephant"
            fill
            className="object-cover object-[center_35%]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.22em] text-citrus uppercase">
            The Movement
          </p>
          <h2
            className="font-display mt-3 text-3xl font-extrabold tracking-tight uppercase sm:mt-4 sm:text-5xl lg:text-6xl"
            style={{ fontWeight: 800 }}
          >
            Fashion with
            <br />
            a pulse
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-bone/85 sm:mt-6 sm:text-base md:text-lg">
            Angry Elephant Clothing is where fashion and purpose collide. A
            percentage of revenue from each item purchased provides a donation
            to organizations with boots on the ground protecting the remaining
            Loxodonta elephants in Africa.
          </p>
          <Link
            href="/about"
            className="mt-7 inline-flex w-full items-center justify-center bg-citrus px-6 py-3.5 text-sm font-bold tracking-wide text-ink uppercase sm:mt-8 sm:w-auto"
          >
            Read the Story
          </Link>
        </div>
      </div>
    </section>
  );
}
