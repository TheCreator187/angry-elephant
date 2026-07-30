import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-ink text-bone">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8">
        <div className="min-w-0 lg:col-span-5">
          <p
            className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl"
            style={{ fontWeight: 800 }}
          >
            ANGRY ELEPHANT
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-bone/70">
            Take this journey with us to help save the elephants. Fashion and
            purpose collide — a percentage of every purchase supports
            organizations protecting Loxodonta in Africa.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.2em] text-citrus uppercase">
              Navigate
            </p>
            <ul className="mt-4 space-y-2 text-sm text-bone/80">
              <li>
                <Link href="/shop" className="hover:text-citrus">
                  Capsule
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-citrus">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-citrus">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="https://angryelephant.net/adopt-a-elephant/"
                  className="hover:text-citrus"
                  target="_blank"
                  rel="noreferrer"
                >
                  Adopt an Elephant
                </a>
              </li>
            </ul>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.2em] text-citrus uppercase">
              Help
            </p>
            <ul className="mt-4 space-y-2 text-sm text-bone/80">
              <li>
                <a
                  href="https://angryelephant.net/shipping-returns/"
                  className="hover:text-citrus"
                  target="_blank"
                  rel="noreferrer"
                >
                  Shipping & Returns
                </a>
              </li>
              <li>
                <Link href="/cart" className="hover:text-citrus">
                  Cart
                </Link>
              </li>
              <li>
                <a href="tel:+13476690411" className="hover:text-citrus">
                  (347) 669-0411
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-2 min-w-0 sm:col-span-1">
            <p className="text-xs font-semibold tracking-[0.2em] text-citrus uppercase">
              Newsletter
            </p>
            <p className="mt-4 text-sm text-bone/70">
              New drops and upcoming sales.
            </p>
            <form className="mt-4 flex max-w-md gap-2" action="#">
              <label htmlFor="footer-email" className="sr-only">
                Email
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Email address"
                className="min-w-0 flex-1 border border-bone/20 bg-transparent px-3 py-2.5 text-sm text-bone placeholder:text-bone/40"
              />
              <button
                type="submit"
                className="shrink-0 bg-citrus px-3 py-2.5 text-xs font-bold tracking-wide text-ink uppercase"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="border-t border-bone/10 px-4 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center text-xs text-bone/50 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Angry Elephant Clothing · Chatsworth, CA
      </div>
    </footer>
  );
}
