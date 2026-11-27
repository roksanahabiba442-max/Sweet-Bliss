import React from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, ViewId } from '../types';
import { buildCartWhatsAppMessage, buildWhatsAppUrl, formatTaka } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  subtotal: number;
  orderNote: string;
  onClose: () => void;
  onUpdateQuantity: (key: string, quantity: number) => void;
  onRemoveItem: (key: string) => void;
  onOrderNoteChange: (note: string) => void;
  onNavigate: (view: ViewId) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  subtotal,
  orderNote,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onOrderNoteChange,
  onNavigate,
}) => {
  if (!isOpen) return null;

  const whatsappUrl = buildWhatsAppUrl(
    buildCartWhatsAppMessage(items, subtotal, { orderNote })
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2C1810]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart Drawer"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md bg-[#FAF5EF] h-full flex flex-col shadow-warm-lg">
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#3B2314]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#B8621B]" />
            <h2 className="font-serif text-xl font-bold text-[#3B2314]">
              Your Dessert Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="w-9 h-9 rounded-full hover:bg-[#F3ECE2] flex items-center justify-center text-[#3B2314] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-white mx-auto flex items-center justify-center shadow-warm-sm">
                <ShoppingBag className="w-7 h-7 text-[#D8A47F]" />
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-[#3B2314]">
                  Your bag is empty
                </p>
                <p className="text-sm text-[#6E5649] mt-1">
                  Add homemade brownies, truffles, or dessert cups to begin.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('shop');
                }}
                className="bg-[#3B2314] text-white px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              >
                Browse Desserts
              </button>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.key}
                  className="bg-white rounded-2xl p-3.5 border border-[#3B2314]/[0.06] shadow-warm-sm flex gap-3.5"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#F3ECE2] shrink-0">
                    <ResilientImage
                      src={item.image}
                      alt={item.productName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-serif text-sm font-bold text-[#3B2314] truncate">
                          {item.productName}
                        </h3>
                        <p className="text-xs text-[#6E5649] truncate">
                          {item.variantLabel}
                        </p>
                        {item.giftNote && (
                          <p className="text-[11px] text-[#B8621B] mt-0.5 truncate">
                            Note: {item.giftNote}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.productName}`}
                        className="text-[#6E5649] hover:text-red-700 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center bg-[#FAF5EF] rounded-full border border-[#3B2314]/15 p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[#3B2314] hover:bg-white cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[#3B2314] hover:bg-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#3B2314] tabular-nums">
                        {formatTaka(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <label className="block text-xs font-semibold text-[#5C3826] mb-1.5">
                  Order / Gift Note
                </label>
                <textarea
                  rows={2}
                  value={orderNote}
                  onChange={(e) => onOrderNoteChange(e.target.value)}
                  placeholder="Add ribbon note, preferred delivery time, or dietary preference..."
                  className="w-full bg-white border border-[#3B2314]/15 rounded-2xl px-3.5 py-2 text-xs text-[#3B2314] placeholder:text-[#6E5649] focus:outline-none focus:border-[#B8621B]"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#3B2314]/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#5C3826]">Subtotal</span>
              <span className="text-xl font-bold text-[#3B2314] tabular-nums">
                {formatTaka(subtotal)}
              </span>
            </div>
            <p className="text-xs text-[#6E5649]">
              Dhaka delivery fee / pickup slot selected at checkout (editable placeholder).
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('cart');
                }}
                className="py-3 px-4 rounded-full border border-[#3B2314]/20 text-xs font-semibold text-[#3B2314] hover:bg-[#FAF5EF] transition-colors cursor-pointer"
              >
                View Full Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('checkout');
                }}
                className="py-3 px-4 rounded-full bg-[#3B2314] hover:bg-[#5C3826] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Checkout
              </button>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1DA851] hover:opacity-95 text-white py-3 px-4 rounded-full text-xs font-semibold transition-opacity"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order Cart via WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
