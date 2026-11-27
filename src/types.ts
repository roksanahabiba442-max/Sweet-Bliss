export type CategorySlug =
  | 'all'
  | 'brownies'
  | 'chocolates'
  | 'dessert-cups'
  | 'cheesecakes'
  | 'gift-boxes';

export type ViewId =
  | 'home'
  | 'shop'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'custom-orders'
  | 'about'
  | 'contact'
  | 'account';

export type PolicyKey =
  | 'delivery'
  | 'refund'
  | 'privacy'
  | 'terms';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAtPrice?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  compareAtPrice?: number;
  unitLabel?: string;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  featured?: boolean;
  bestSeller?: boolean;
  egglessAvailable?: boolean;
  highlightNote?: string;
  ingredients: string[];
  allergens: string;
  shelfLife: string;
  variants: ProductVariant[];
}

export interface CartItem {
  key: string;
  productId: string;
  productName: string;
  image: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  giftNote?: string;
}

export interface CategoryInfo {
  slug: CategorySlug;
  title: string;
  subtitle: string;
  isCustomRedirect?: boolean;
  image: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  initials: string;
  area: string;
  occasion: string;
  rating: number;
  quote: string;
  productPurchased: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  fulfillmentType: 'delivery' | 'pickup';
  addressOrPickup: string;
  deliveryArea: string;
  preferredDate: string;
  preferredSlot: string;
  paymentMethod: string;
  items: CartItem[];
  subtotal: number;
  deliveryFeeLabel: string;
  deliveryFeeAmount: number;
  total: number;
  orderNote: string;
}
