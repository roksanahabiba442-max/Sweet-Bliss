import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { CategorySlug, Product, ProductVariant, ViewId } from '../types';
import { buildWhatsAppUrl, formatTaka } from '../utils/whatsapp';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';

interface ProductDetailViewProps {
  product: Product;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    giftNote?: string
  ) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewId, category?: CategorySlug) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigate,
}) => {
  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [giftNote, setGiftNote] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setActiveImage(product.image);
    setSelectedVariant(product.variants[0]);
    setQuantity(1);
    setGiftNote('');
    setAddedFeedback(false);
  }, [product]);

  const isWishlisted = wishlist.includes(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured)
  ).slice(0, 3);

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity, giftNote.trim() || undefined);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const whatsappMessage = [
    `Hello Sweet Bliss! I would like to order:`,
    `- ${product.name} (${selectedVariant.label}) x${quantity}`,
    `Total: ${formatTaka(selectedVariant.price * quantity)}`,
    giftNote.trim() ? `Gift Note: ${giftNote.trim()}` : '',
    `Please confirm batch availability for Dhaka delivery.`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#6E5649] mb-6">
        <button
          type="button"
          onClick={() => onNavigate('shop', product.category)}
          className="inline-flex items-center gap-1.5 font-semibold text-[#3B2314] hover:text-[#B8621B] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {product.categoryLabel}</span>
        </button>
        <span aria-hidden="true">/</span>
        <span className="truncate">{product.name}</span>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Sticky Left Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-white border border-[#3B2314]/[0.06] shadow-warm-sm">
            <ResilientImage
              src={activeImage}
              alt={product.name}
              fallbackLabel={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                className={`aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all cursor-pointer bg-white ${
                  activeImage === imgUrl
                    ? 'border-[#B8621B] shadow-warm-sm'
                    : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <ResilientImage
                  src={imgUrl}
                  alt={`${product.name} view ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Contiguous Purchase Module */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#B8621B]">
                {product.categoryLabel}
                {product.egglessAvailable ? ' · Eggless Option Available' : ''}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#3B2314] tabular-nums">
                <Star className="w-4 h-4 fill-[#D8A47F] text-[#B8621B]" />
                {product.rating.toFixed(1)} ({product.reviewCount} sample reviews)
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-2">
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl sm:text-3xl font-bold text-[#3B2314]">
                {formatTaka(selectedVariant.price)}
              </span>
              {selectedVariant.compareAtPrice && (
                <span className="text-base text-[#6E5649] line-through">
                  {formatTaka(selectedVariant.compareAtPrice)}
                </span>
              )}
              <span className="text-xs text-[#6E5649]">
                Editable placeholder pricing
              </span>
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#5C3826] leading-relaxed">
              {product.fullDescription}
            </p>
          </div>

          {/* Box / Portion Variant Selector */}
          <div className="space-y-2.5 pt-2 border-t border-[#3B2314]/10">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C3826]">
              Select Box / Portion Size
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.variants.map((variant) => {
                const active = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-4 py-3 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-[#3B2314] text-white border-[#3B2314]'
                        : 'bg-[#FAF5EF] text-[#3B2314] border-[#3B2314]/15 hover:border-[#B8621B]'
                    }`}
                  >
                    <span className="text-xs font-semibold">{variant.label}</span>
                    <span className="text-xs font-bold tabular-nums shrink-0">
                      {formatTaka(variant.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Gift / Dietary Note */}
          <div>
            <label
              htmlFor="pdp-gift-note"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C3826] mb-1.5"
            >
              Optional Note (Gift Card / Eggless Request)
            </label>
            <input
              id="pdp-gift-note"
              type="text"
              value={giftNote}
              onChange={(e) => setGiftNote(e.target.value)}
              placeholder="e.g., Happy Birthday! / Eggless batch please"
              className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] placeholder:text-[#6E5649] focus:outline-none focus:border-[#B8621B]"
            />
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center bg-[#FAF5EF] border border-[#3B2314]/15 rounded-full p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#3B2314] hover:bg-white transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold text-[#3B2314] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#3B2314] hover:bg-white transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#3B2314] hover:bg-[#5C3826] text-white py-3.5 px-6 rounded-full text-sm font-semibold transition-colors cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart · {formatTaka(selectedVariant.price * quantity)}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart · {formatTaka(selectedVariant.price * quantity)}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  isWishlisted
                    ? 'bg-[#F3D5DE] border-[#F3D5DE] text-[#8E2440]'
                    : 'bg-[#FAF5EF] border-[#3B2314]/15 text-[#3B2314] hover:bg-[#F3D5DE]/60'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1DA851] hover:opacity-95 text-white py-3.5 px-6 rounded-full text-sm font-semibold transition-opacity"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order via WhatsApp</span>
            </a>
          </div>

          {/* Ingredients & Dhaka Delivery Info */}
          <div className="pt-4 border-t border-[#3B2314]/10 space-y-4 text-sm">
            <div>
              <h2 className="font-serif text-base font-bold text-[#3B2314] mb-1.5">
                Homemade Ingredients
              </h2>
              <p className="text-[#5C3826] leading-relaxed">
                {product.ingredients.join(' · ')}
              </p>
              <p className="text-xs text-[#6E5649] mt-1.5">
                <strong>Allergens:</strong> {product.allergens}
              </p>
            </div>

            <div className="bg-[#FAF5EF] rounded-2xl p-4 space-y-2 border border-[#3B2314]/[0.06]">
              <div className="flex items-start gap-2.5 text-xs text-[#5C3826]">
                <Truck className="w-4 h-4 text-[#B8621B] shrink-0 mt-0.5" />
                <span>
                  <strong>Dhaka Delivery Note:</strong> Prepared fresh in small batches and packed in protective, temperature-conscious boxes with WhatsApp dispatch updates.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-[#5C3826]">
                <ShieldCheck className="w-4 h-4 text-[#B8621B] shrink-0 mt-0.5" />
                <span>
                  <strong>Storage &amp; Freshness:</strong> {product.shelfLife}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Treats */}
      <section className="mt-16 pt-12 border-t border-[#3B2314]/10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
              Pair It With
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B2314] mt-1">
              Related Treats You May Love
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', 'all')}
            className="text-sm font-semibold text-[#B8621B] hover:text-[#3B2314] cursor-pointer"
          >
            View All Desserts
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              isWishlisted={wishlist.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={(p) => onAddToCart(p, p.variants[0], 1)}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
