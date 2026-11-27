import React from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';
import { formatTaka } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
}) => {
  return (
    <article className="group bg-white rounded-3xl p-3.5 shadow-warm-sm hover:shadow-warm-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between border border-[#3B2314]/[0.06]">
      <div>
        <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#F3ECE2]">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-[#B8621B]"
            aria-label={`View details for ${product.name}`}
          >
            <ResilientImage
              src={product.image}
              alt={product.name}
              fallbackLabel={product.name}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
          </button>

          {product.bestSeller && (
            <span className="absolute top-3 left-3 bg-[#FFFFFF]/92 backdrop-blur-sm text-[#3B2314] text-xs font-semibold px-3 py-1 rounded-full shadow-warm-sm pointer-events-none">
              Customer Favorite
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-warm-sm focus-visible:outline-2 focus-visible:outline-[#B8621B] ${
              isWishlisted
                ? 'bg-[#F3D5DE] text-[#8E2440]'
                : 'bg-white/92 text-[#3B2314] hover:bg-[#F3D5DE]/70'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="px-1.5 pt-3.5">
          <div className="flex items-center justify-between gap-2 text-xs text-[#6E5649]">
            <span className="font-semibold tracking-wide text-[#B8621B]">
              {product.categoryLabel}
              {product.unitLabel ? ` · ${product.unitLabel}` : ''}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#3B2314] tabular-nums shrink-0">
              <Star className="w-3.5 h-3.5 fill-[#D8A47F] text-[#B8621B]" />
              {product.rating.toFixed(1)}
              <span className="font-normal text-[#6E5649]">({product.reviewCount})</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="mt-1.5 text-left block w-full focus-visible:outline-2 focus-visible:outline-[#B8621B] rounded"
          >
            <h3 className="font-serif text-lg font-semibold text-[#3B2314] group-hover:text-[#B8621B] transition-colors leading-snug">
              {product.name}
            </h3>
          </button>

          <p className="mt-1.5 text-sm text-[#6E5649] line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-1.5 pt-4 mt-2 flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2 tabular-nums">
          <span className="text-lg font-bold text-[#3B2314]">
            {formatTaka(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-[#6E5649] line-through">
              {formatTaka(product.compareAtPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="inline-flex items-center justify-center gap-1.5 bg-[#3B2314] hover:bg-[#5C3826] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B8621B]"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </article>
  );
};
