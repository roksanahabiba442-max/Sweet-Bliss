import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { CategorySlug, Product, ViewId } from '../types';
import { ProductCard } from './ProductCard';

interface ShopViewProps {
  selectedCategory: CategorySlug;
  wishlist: string[];
  onCategoryChange: (category: CategorySlug) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewId) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const ShopView: React.FC<ShopViewProps> = ({
  selectedCategory,
  wishlist,
  onCategoryChange,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigate,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [egglessOnly, setEgglessOnly] = useState(false);

  const categoryTabs: { slug: CategorySlug; label: string }[] = [
    { slug: 'all', label: 'All Desserts' },
    { slug: 'brownies', label: 'Brownies' },
    { slug: 'chocolates', label: 'Chocolates' },
    { slug: 'dessert-cups', label: 'Dessert Cups' },
    { slug: 'cheesecakes', label: 'Cheesecakes' },
    { slug: 'gift-boxes', label: 'Gift Boxes' },
  ];

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query);
      const matchesEggless = !egglessOnly || Boolean(p.egglessAvailable);
      return matchesCat && matchesQuery && matchesEggless;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [selectedCategory, searchTerm, sortBy, egglessOnly]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#3B2314]/10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
            Sweet Bliss Menu · Dhaka
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
            {categoryTabs.find((t) => t.slug === selectedCategory)?.label || 'Shop All Desserts'}
          </h1>
          <p className="text-sm sm:text-base text-[#5C3826] mt-1.5">
            Homemade brownies, handmade chocolates, dessert cups, cheesecakes, and gift boxes. Prices shown in ৳ (editable placeholders).
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('custom-orders')}
          className="inline-flex items-center gap-2 bg-[#F3D5DE] hover:bg-[#EBBFCC] text-[#3B2314] px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#8E2440]" />
          <span>Need a Custom Dessert Box?</span>
        </button>
      </div>

      {/* Filters & Controls */}
      <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 bg-[#F3ECE2] p-1 rounded-full">
          {categoryTabs.map((tab) => (
            <button
              key={tab.slug}
              type="button"
              onClick={() => onCategoryChange(tab.slug)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === tab.slug
                  ? 'bg-[#3B2314] text-white'
                  : 'text-[#5C3826] hover:text-[#3B2314]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-4 h-4 text-[#6E5649] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search brownies, truffles..."
              className="w-full pl-9 pr-3.5 py-2 rounded-full bg-white border border-[#3B2314]/15 text-xs text-[#3B2314] placeholder:text-[#6E5649] focus:outline-none focus:border-[#B8621B]"
            />
          </div>

          <button
            type="button"
            onClick={() => setEgglessOnly((prev) => !prev)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              egglessOnly
                ? 'bg-[#3B2314] text-white border-[#3B2314]'
                : 'bg-white text-[#3B2314] border-[#3B2314]/15 hover:border-[#B8621B]'
            }`}
          >
            Eggless Available
          </button>

          <div className="inline-flex items-center gap-1.5 bg-white border border-[#3B2314]/15 rounded-full px-3.5 py-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#6E5649]" />
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="text-xs font-semibold text-[#3B2314] bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs text-[#6E5649] mb-5 tabular-nums">
        Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'dessert' : 'desserts'}
      </p>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#3B2314]/[0.06] shadow-warm-sm">
          <h2 className="font-serif text-2xl font-bold text-[#3B2314]">
            No desserts matched your filter
          </h2>
          <p className="text-sm text-[#5C3826] mt-2">
            Try clearing your search or viewing all Sweet Bliss categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setEgglessOnly(false);
              onCategoryChange('all');
            }}
            className="mt-5 px-6 py-2.5 rounded-full bg-[#3B2314] text-white text-sm font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
};
