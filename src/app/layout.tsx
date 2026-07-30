import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/context/CartContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Angry Elephant Clothing",
    template: "%s · Angry Elephant",
  },
  description:
    "Purpose-driven streetwear. Fashion and conservation collide — take a stand against elephant poaching.",
  metadataBase: new URL("https://thecreator187.github.io/angry-elephant"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F3EFE6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-bone text-ink">
        <CartProvider>
          <SiteHeader />
          <main className="flex-1 w-full min-w-0">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
