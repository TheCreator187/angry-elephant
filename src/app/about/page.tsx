import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { withBase } from "@/lib/basePath";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Angry Elephant Clothing — purpose-driven apparel inspired by the plight of the world's elephants.",
};

const acronym = [
  { letter: "A", word: "All" },
  { letter: "N", word: "Negativity" },
  { letter: "G", word: "Gets" },
  { letter: "R", word: "Released" },
  { letter: "Y", word: "Your" },
  { letter: "E", word: "Energy" },
  { letter: "L", word: "Level" },
  { letter: "E", word: "Elevates" },
  { letter: "P", word: "Putting" },
  { letter: "H", word: "Happiness" },
  { letter: "A", word: "At" },
  { letter: "N", word: "Negativity's" },
  { letter: "T", word: "Throne" },
];

export default function AboutPage() {
  return (
    <div className="pt-24 sm:pt-28">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-muted uppercase">
          About
        </p>
        <h1
          className="font-display mt-4 max-w-4xl text-3xl font-extrabold tracking-tight uppercase break-clean sm:text-5xl md:text-6xl"
          style={{ fontWeight: 800 }}
        >
          Where fashion and purpose collide
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Angry Elephant Clothing is a purpose-driven men&apos;s and women&apos;s
          apparel company producing urban and contemporary apparel inspired by
          the plight of the world&apos;s elephant population — and their struggle
          against ivory poachers and every form of oppression that threatens
          their survival.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/10] overflow-hidden bg-ink sm:aspect-[21/9]">
          <Image
            src={withBase("/art/hero.webp")}
            alt="African bull elephant at golden hour"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </section>

      <section className="mt-20 bg-forest text-bone">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2
            className="font-display text-2xl font-extrabold uppercase sm:text-3xl md:text-4xl"
            style={{ fontWeight: 800 }}
          >
            Take a stand
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-bone/85">
            Angry Elephant is the universal symbol of those who cry out against
            inequality, injustice, and every form of oppression. A percentage of
            our revenue from each item purchased provides a donation to
            organizations with boots on the ground protecting the remaining
            Loxodonta elephants in Africa.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex w-full items-center justify-center bg-citrus px-6 py-3.5 text-sm font-bold tracking-wide text-ink uppercase sm:w-auto"
          >
            Shop the Capsule
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2
          className="font-display text-2xl font-extrabold uppercase sm:text-3xl md:text-4xl"
          style={{ fontWeight: 800 }}
        >
          What ANGRY ELEPHANT means
        </h2>
        <p className="mt-4 max-w-xl text-sm text-muted sm:text-base">
          All Negativity Gets Released — Your Energy Level Elevates Putting
          Happiness At Negativity&apos;s Throne.
        </p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {acronym.map((item, i) => (
            <li
              key={`${item.letter}-${item.word}-${i}`}
              className="flex items-baseline gap-4 border-t border-line pt-3"
            >
              <span
                className="font-display text-3xl font-extrabold text-forest"
                style={{ fontWeight: 800 }}
              >
                {item.letter}
              </span>
              <span className="text-sm tracking-wide uppercase">{item.word}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:flex lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2
              className="font-display text-2xl font-extrabold uppercase sm:text-3xl"
              style={{ fontWeight: 800 }}
            >
              Join the movement
            </h2>
            <p className="mt-3 max-w-lg text-sm text-muted">
              Purchase a shirt. Raise awareness. Help protect the herd.
            </p>
          </div>
          <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-0 lg:w-auto">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center border border-ink px-6 py-3.5 text-center text-sm font-bold tracking-wide uppercase hover:bg-ink hover:text-bone sm:w-auto"
            >
              Contact Us
            </Link>
            <a
              href="https://angryelephant.net/adopt-a-elephant/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center bg-ink px-6 py-3.5 text-center text-sm font-bold tracking-wide text-bone uppercase sm:w-auto"
            >
              Adopt an Elephant
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
