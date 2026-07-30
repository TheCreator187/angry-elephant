import Link from "next/link";
import { journalPosts } from "@/data/products";

export function JournalTeaser() {
  return (
    <section className="border-t border-line bg-bone">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
          <h2
            className="font-display text-2xl font-extrabold tracking-tight uppercase sm:text-3xl md:text-4xl"
            style={{ fontWeight: 800 }}
          >
            Journal
          </h2>
          <a
            href="https://angryelephant.net/blog/"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 text-xs font-medium tracking-wide text-muted uppercase hover:text-ink sm:text-sm"
          >
            View all
          </a>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {journalPosts.map((post) => (
            <article key={post.slug} className="min-w-0 border-t border-ink pt-4">
              <p className="text-xs tracking-wide text-muted uppercase">
                {post.date}
              </p>
              <h3
                className="font-display mt-3 text-base font-bold leading-snug uppercase sm:text-lg"
                style={{ fontWeight: 700 }}
              >
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {post.excerpt}
              </p>
              <p className="mt-3 text-xs text-muted">By {post.author}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 sm:mt-10">
          <Link
            href="/about"
            className="text-sm font-bold tracking-wide uppercase underline underline-offset-4"
          >
            Learn what Angry Elephant means
          </Link>
        </div>
      </div>
    </section>
  );
}
