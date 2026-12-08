export type UserRole = 'buyer' | 'seller' | 'admin';

export interface AppUser {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: UserRole;
  status: 'active' | 'blocked';
  phone?: string;
  bio?: string;
  storeName?: string;
  storeDescription?: string;
}

export interface User {
  success: boolean;
  data: {
    _id: string;
    name: string;
    email: string;
    image?: string;
    role: UserRole;
    status: 'active' | 'blocked';
    phone?: string;
    bio?: string;
    storeName?: string;
    storeDescription?: string;
  };
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export interface Product {
  _id: string;
  name: string;
  categoryId: string;
  categoryName?: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  previewImages: string[];
  regularPrice: number;
  discountPrice?: number;
  tags: string[];
  fileType: string;
  fileSize: string;
  sellerId: string;
  status: 'pending' | 'approved' | 'rejected' | 'archived';
  rejectionReason?: string;
  rating: number;
  reviewCount: number;
  totalSales: number;
  createdAt: string;
  digitalFileKey?: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  buyerId: string;
  buyerEmail: string;
  items: Array<{
    productId: string;
    name: string;
    thumbnail: string;
    fileType: string;
    price: number;
    sellerId: string;
    commission: number;
    netEarnings: number;
  }>;
  subtotal: number;
  discount: number;
  totalAmount: number;
  currency: string;
  paymentGateway: string;
  transactionId?: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'cancelled';
  orderStatus: 'pending' | 'completed' | 'cancelled';
  validatedAt?: string;
  createdAt: string;
}
