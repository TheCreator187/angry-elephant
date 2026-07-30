import { withBase } from "@/lib/basePath";
import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    slug: "street-sage-white",
    name: "Street Sage — White",
    price: 45,
    brand: "ANGRYELEPHANTCLOTHING",
    category: "capsule",
    description:
      "Street Sage Global Explorer on organic cotton. World Elephant Day Capsule Collection — a percentage of every sale supports elephant protection.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    images: [withBase("/merch/street-sage-white.png")],
    new: true,
    featured: true,
    popular: true,
  },
  {
    id: "2",
    slug: "street-sage-french-navy",
    name: "Street Sage — French Navy",
    price: 45,
    brand: "ANGRYELEPHANTCLOTHING",
    category: "capsule",
    description:
      "Street Sage Global Explorer in French Navy. Organic cotton creator tee from the World Elephant Day Capsule Collection.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    images: [withBase("/merch/street-sage-french-navy.png")],
    new: true,
    featured: true,
    popular: true,
  },
  {
    id: "3",
    slug: "street-sage-desert-dust",
    name: "Street Sage — Desert Dust",
    price: 45,
    brand: "ANGRYELEPHANTCLOTHING",
    category: "capsule",
    description:
      "Street Sage Global Explorer in Desert Dust. Soft organic cotton with the signature sunglass elephant graphic.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    images: [withBase("/merch/street-sage-desert-dust.png")],
    new: true,
    featured: true,
  },
  {
    id: "4",
    slug: "street-sage-khaki",
    name: "Street Sage — Khaki",
    price: 45,
    brand: "ANGRYELEPHANTCLOTHING",
    category: "capsule",
    description:
      "Street Sage Global Explorer in Khaki. Capsule essential built for everyday drip with a purpose-driven edge.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    images: [withBase("/merch/street-sage-khaki.png")],
    new: true,
    featured: true,
  },
  {
    id: "5",
    slug: "street-sage-lavender",
    name: "Street Sage — Lavender",
    price: 45,
    brand: "ANGRYELEPHANTCLOTHING",
    category: "capsule",
    description:
      "Street Sage Global Explorer in Lavender. Organic cotton creator tee from the World Elephant Day Capsule Collection.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    images: [withBase("/merch/street-sage-lavender.png")],
    new: true,
    popular: true,
  },
  {
    id: "6",
    slug: "street-sage-heather-grey",
    name: "Street Sage — Heather Grey",
    price: 45,
    brand: "ANGRYELEPHANTCLOTHING",
    category: "capsule",
    description:
      "Street Sage Global Explorer in Heather Grey. Clean streetwear graphic on organic cotton — wear the movement.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    images: [withBase("/merch/street-sage-heather-grey.png")],
    new: true,
    popular: true,
  },
];

export const journalPosts = [
  {
    slug: "earth-day-2024",
    title: "EARTH DAY 2024",
    date: "Apr 27th 2024",
    author: "ANGRY ELEPHANT",
    excerpt: "Standing with the planet — our Earth Day reflection and call to action.",
  },
  {
    slug: "world-peace-day-2023",
    title: "2023 World Peace Day Speech! (TIMES SQUARE 42nd St.)",
    date: "Oct 14th 2023",
    author: "Angry Elephant",
    excerpt: "From Times Square — the vision, the voice, the movement.",
  },
  {
    slug: "web3-event",
    title: "WEB3 EVENT",
    date: "Jan 11th 2023",
    author: "HECK",
    excerpt:
      "Sharing what ANGRY ELEPHANT means and the vision for the brand's future.",
  },
  {
    slug: "wwf-african-elephant-adoption",
    title: "WWF AFRICAN ELEPHANT ADOPTION",
    date: "Oct 23rd 2022",
    author: "Heck",
    excerpt: "Adopting and protecting — boots on the ground for the herd.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id)
    .slice(0, limit);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}
