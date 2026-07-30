import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Angry Elephant Clothing — Chatsworth, CA. Call (347) 669-0411.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
