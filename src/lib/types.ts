export type ProductCategory = 'nam' | 'nu' | 'tre-em' | 'phu-kien' | 'sale';

export type PlaceholderImage = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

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
  images?: PlaceholderImage[];
};

export type CartItem = {
  product: Product;
  size: string;
  color: string;
  quantity: number;
};

export type UserRole = 'customer' | 'admin';

export type User = {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
};

export type PublicUser = Omit<User, 'passwordHash'>;

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'completed' | 'cancelled';

export type OrderItem = {
  productId: string;
  productName: string;
  productSlug: string;
  productCategory: ProductCategory;
  imageUrl?: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
};

export type OrderCustomer = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
};

export type Order = {
  id: string;
  userId?: string;
  userEmail?: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: 'cod' | 'card';
  status: OrderStatus;
  customer: OrderCustomer;
  createdAt: string;
  updatedAt: string;
};
