import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { OrderRecord, Product, ViewId } from '../types';
import { formatTaka } from '../utils/whatsapp';
import { ProductCard } from './ProductCard';

interface WishlistAccountViewProps {
  wishlist: string[];
  orders: OrderRecord[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewId) => void;
}

export const WishlistAccountView: React.FC<WishlistAccountViewProps> = ({
  wishlist,
  orders,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigate,
}) => {
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
      <div className="pb-6 border-b border-[#3B2314]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
            Sweet Bliss Account &amp; Saved Treats
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
            Your Wishlist &amp; Orders
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="inline-flex items-center gap-2 bg-[#3B2314] text-white px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Explore Menu</span>
        </button>
      </div>

      {/* Saved Wishlist */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-[#B8621B]" />
          <h2 className="font-serif text-2xl font-bold text-[#3B2314]">
            Saved Wishlist ({savedProducts.length})
          </h2>
        </div>

        {savedProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-[#3B2314]/[0.06] shadow-warm-sm">
            <p className="font-serif text-xl font-bold text-[#3B2314]">
              No saved treats yet
            </p>
            <p className="text-sm text-[#5C3826] mt-1">
              Tap the heart icon on any brownie, chocolate box, or cheesecake to save it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        )}
      </section>

      {/* Session Orders */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#3B2314]">
          Recent Orders ({orders.length})
        </h2>
        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-[#3B2314]/[0.06] shadow-warm-sm text-sm text-[#5C3826]">
            Orders you place during this session will appear here with reference numbers and Dhaka schedule details.
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.orderNumber}
                className="bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
                    Order #{order.orderNumber} · {order.createdAt}
                  </p>
                  <p className="font-serif text-lg font-bold text-[#3B2314] mt-1">
                    {order.items.map((i) => `${i.productName} ×${i.quantity}`).join(', ')}
                  </p>
                  <p className="text-xs text-[#6E5649] mt-1">
                    {order.addressOrPickup} · {order.preferredDate} ({order.preferredSlot})
                  </p>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <p className="text-lg font-bold text-[#3B2314] tabular-nums">
                    {formatTaka(order.total)}
                  </p>
                  <p className="text-xs text-[#5C3826]">{order.paymentMethod}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
