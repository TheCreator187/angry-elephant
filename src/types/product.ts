export type ProductBrand = "ANGRYELEPHANTCLOTHING" | "DR!PPY";
export type ProductCategory = "capsule" | "drippy" | "sets" | "accessories";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  brand: ProductBrand;
  category: ProductCategory;
  description: string;
  sizes: string[];
  images: string[];
  featured?: boolean;
  new?: boolean;
  popular?: boolean;
};

export type CartItem = {
  productId: string;
  size: string;
  quantity: number;
};
