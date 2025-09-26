export type ProductCategory = 'nam' | 'nu' | 'tre-em' | 'phu-kien' | 'sale';

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  details: string;
  care: string;
  imageIds: string[];
  price: number;
  salePrice?: number;
  category: ProductCategory;
  categoryName: string;
  tags: ('new' | 'featured' | 'sale')[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviewCount: number;
};

export type CartItem = {
  product: Product;
  size: string;
  color: string;
  quantity: number;
};
