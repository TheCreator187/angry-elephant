"use client";

import { useState, type FormEvent } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pt-24 sm:pt-28">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 pb-16 sm:gap-14 sm:px-6 sm:pb-20 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] text-muted uppercase">
            Contact
          </p>
          <h1
            className="font-display mt-4 text-3xl font-extrabold tracking-tight uppercase sm:text-4xl md:text-5xl"
            style={{ fontWeight: 800 }}
          >
            Let&apos;s talk
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Need help with an order, wholesale, or the movement? Reach out —
            we&apos;re here.
          </p>

          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                Phone
              </dt>
              <dd className="mt-2">
                <a href="tel:+13476690411" className="text-lg font-medium hover:text-forest">
                  (347) 669-0411
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                Address
              </dt>
              <dd className="mt-2 leading-relaxed">
                19749 Dearborn St
                <br />
                Chatsworth, CA 91311
                <br />
                United States
              </dd>
            </div>
          </dl>
        </div>

        <div className="min-w-0 border border-line bg-white/40 p-5 sm:p-8">
          {sent ? (
            <div className="flex h-full min-h-64 flex-col justify-center">
              <p
                className="font-display text-2xl font-bold uppercase"
                style={{ fontWeight: 700 }}
              >
                Message received
              </p>
              <p className="mt-3 text-sm text-muted">
                Thanks for reaching out. We&apos;ll get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 self-start text-sm font-bold tracking-wide uppercase underline underline-offset-4"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="text-xs font-semibold tracking-wide uppercase">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="mt-2 w-full border border-line bg-bone px-3 py-3 text-sm outline-none focus:border-ink"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs font-semibold tracking-wide uppercase">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full border border-line bg-bone px-3 py-3 text-sm outline-none focus:border-ink"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-xs font-semibold tracking-wide uppercase">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="mt-2 w-full resize-y border border-line bg-bone px-3 py-3 text-sm outline-none focus:border-ink"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-ink py-4 text-sm font-bold tracking-wide text-bone uppercase"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
