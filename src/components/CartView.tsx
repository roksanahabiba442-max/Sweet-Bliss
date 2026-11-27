import React from 'react';
import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { CartItem, ViewId } from '../types';
import { buildCartWhatsAppMessage, buildWhatsAppUrl, formatTaka } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface CartViewProps {
  items: CartItem[];
  subtotal: number;
  orderNote: string;
  onUpdateQuantity: (key: string, quantity: number) => void;
  onRemoveItem: (key: string) => void;
  onOrderNoteChange: (note: string) => void;
  onNavigate: (view: ViewId) => void;
}

export const CartView: React.FC<CartViewProps> = ({
  items,
  subtotal,
  orderNote,
  onUpdateQuantity,
  onRemoveItem,
  onOrderNoteChange,
  onNavigate,
}) => {
  const whatsappUrl = buildWhatsAppUrl(
    buildCartWhatsAppMessage(items, subtotal, { orderNote })
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="pb-6 border-b border-[#3B2314]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
            Shopping Bag
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
            Your Shopping Cart
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="text-sm font-semibold text-[#B8621B] hover:text-[#3B2314] cursor-pointer"
        >
          Continue Shopping
        </button>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 bg-white rounded-3xl p-12 text-center border border-[#3B2314]/[0.06] shadow-warm-sm space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#FAF5EF] mx-auto flex items-center justify-center">
            <ShoppingBag className="w-7 h-7 text-[#D8A47F]" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#3B2314]">
            Your dessert cart is empty
          </h2>
          <p className="text-sm text-[#5C3826] max-w-md mx-auto">
            Explore our freshly baked brownies, handmade chocolate truffles, dessert cups, and gift boxes.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="bg-[#3B2314] hover:bg-[#5C3826] text-white px-7 py-3 rounded-full text-sm font-semibold cursor-pointer"
          >
            Shop Desserts
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Itemized List */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.key}
                className="bg-white rounded-3xl p-4 sm:p-5 border border-[#3B2314]/[0.06] shadow-warm-sm flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-[#F3ECE2] shrink-0">
                  <ResilientImage
                    src={item.image}
                    alt={item.productName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h2 className="font-serif text-lg font-bold text-[#3B2314]">
                    {item.productName}
                  </h2>
                  <p className="text-xs text-[#6E5649] mt-0.5">
                    {item.variantLabel} · {formatTaka(item.unitPrice)} each
                  </p>
                  {item.giftNote && (
                    <p className="text-xs text-[#B8621B] mt-1">
                      Note: {item.giftNote}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5">
                  <div className="inline-flex items-center bg-[#FAF5EF] border border-[#3B2314]/15 rounded-full p-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#3B2314] hover:bg-white cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-bold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#3B2314] hover:bg-white cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="text-base font-bold text-[#3B2314] tabular-nums min-w-[78px] text-right">
                    {formatTaka(item.unitPrice * item.quantity)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.key)}
                    aria-label={`Remove ${item.productName}`}
                    className="p-2 text-[#6E5649] hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-5 lg:sticky lg:top-24">
            <h2 className="font-serif text-xl font-bold text-[#3B2314]">
              Order Summary
            </h2>

            <div>
              <label
                htmlFor="cart-order-note"
                className="block text-xs font-semibold text-[#5C3826] mb-1.5"
              >
                Order / Gift Card Note
              </label>
              <textarea
                id="cart-order-note"
                rows={3}
                value={orderNote}
                onChange={(e) => onOrderNoteChange(e.target.value)}
                placeholder="Write a personal gift message or delivery instructions..."
                className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-3.5 py-2.5 text-sm text-[#3B2314] placeholder:text-[#6E5649] focus:outline-none focus:border-[#B8621B]"
              />
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#3B2314]/10 text-sm">
              <div className="flex items-center justify-between text-[#5C3826]">
                <span>Subtotal</span>
                <span className="font-bold text-[#3B2314] tabular-nums">
                  {formatTaka(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#6E5649]">
                <span>Dhaka Delivery / Pickup</span>
                <span>Configured at next step</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('checkout')}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#3B2314] hover:bg-[#5C3826] text-white py-3.5 px-6 rounded-full text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1DA851] hover:opacity-95 text-white py-3.5 px-6 rounded-full text-sm font-semibold transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Checkout via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
