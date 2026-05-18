export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface Product {
  id: string;
  categorySlug: string;
  name: string;
  image: string;
  description: string;
}
