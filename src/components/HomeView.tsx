import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Snowflake,
  Star,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  CATEGORIES,
  CUSTOMER_REVIEWS,
  PRODUCTS,
} from '../data/catalog';
import { CategorySlug, Product, ViewId } from '../types';
import { buildWhatsAppUrl, formatTaka, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewId, category?: CategorySlug) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onNavigate,
}) => {
  const [featuredFilter, setFeaturedFilter] = useState<CategorySlug>('all');
  const [quickOccasion, setQuickOccasion] = useState('Birthday Dessert Box');
  const [quickArea, setQuickArea] = useState('Gulshan / Banani');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickSent, setQuickSent] = useState(false);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).filter(
    (p) => featuredFilter === 'all' || p.category === featuredFilter
  );

  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPhone.trim()) return;
    setQuickSent(true);
  };

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#B8621B]">
              Homemade Bakery &amp; Chocolatier · Dhaka, Bangladesh
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#3B2314] leading-[1.12] tracking-tight">
              Handcrafted <span className="italic font-normal text-[#B8621B]">Happiness,</span> Delivered to Your Door
            </h1>
            <p className="text-base sm:text-lg text-[#5C3826] max-w-xl leading-relaxed">
              Freshly made brownies, chocolates, and desserts for your sweetest moments.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('shop', 'all')}
                className="inline-flex items-center justify-center gap-2 bg-[#3B2314] hover:bg-[#5C3826] text-white px-7 py-3.5 rounded-full text-sm font-semibold shadow-warm-sm hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Shop Desserts</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('shop', 'gift-boxes')}
                className="inline-flex items-center justify-center gap-2 bg-[#F3D5DE] hover:bg-[#EBBFCC] text-[#3B2314] px-7 py-3.5 rounded-full text-sm font-semibold transition-colors cursor-pointer"
              >
                <Gift className="w-4 h-4 text-[#8E2440]" />
                <span>Explore Gift Boxes</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden bg-white shadow-warm-lg aspect-[4/3] border border-[#3B2314]/[0.06]">
              <ResilientImage
                src={BRAND_ASSETS.heroSpread}
                alt="Handcrafted brownies, truffles, and dessert cups by Sweet Bliss Dhaka"
                fallbackLabel="Sweet Bliss Signature Dessert Spread"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/65 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                <div className="bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-2xl shadow-warm-sm">
                  <p className="text-xs text-[#6E5649] font-medium">Signature Homemade Boxes</p>
                  <p className="font-serif text-base font-bold text-[#3B2314]">
                    Brownies &amp; Truffles · <span className="tabular-nums text-[#B8621B]">From ৳320</span>
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl('Hello Sweet Bliss! I would like to place a dessert order in Dhaka.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1DA851] hover:opacity-95 text-white px-4 py-2.5 rounded-full text-xs font-semibold shadow-warm-sm transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width trust strip below hero */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white rounded-2xl p-4 sm:px-6 border border-[#3B2314]/[0.08] shadow-warm-sm">
          <div className="flex items-center gap-3">
            <PackageCheck className="w-5 h-5 text-[#B8621B] shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#3B2314]">Fresh Homemade Batches</p>
              <p className="text-xs text-[#6E5649]">Baked to order in small Dhaka batches</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Snowflake className="w-5 h-5 text-[#B8621B] shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#3B2314]">Protective Dhaka Packaging</p>
              <p className="text-xs text-[#6E5649]">Impact-conscious &amp; chilled care</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Star className="w-5 h-5 fill-[#D8A47F] text-[#B8621B] shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#3B2314]">4.9 / 5 Customer Rating</p>
              <p className="text-xs text-[#6E5649]">Loved for treats, gifting &amp; celebrations</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="bg-[#FDF9F3] border-y border-[#3B2314]/[0.06] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
                Shop by Category
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
                Explore Every Sweet Craving
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop', 'all')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8621B] hover:text-[#3B2314] transition-colors cursor-pointer"
            >
              <span>Browse Full Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.title}
                type="button"
                onClick={() =>
                  cat.isCustomRedirect
                    ? onNavigate('custom-orders')
                    : onNavigate('shop', cat.slug)
                }
                className="group bg-white rounded-2xl p-3 text-left border border-[#3B2314]/[0.06] shadow-warm-sm hover:shadow-warm-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F3ECE2] mb-3">
                  <ResilientImage
                    src={cat.image}
                    alt={cat.title}
                    fallbackLabel={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-serif text-base font-bold text-[#3B2314] group-hover:text-[#B8621B] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-[#6E5649] mt-0.5 line-clamp-2">{cat.subtitle}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
              Featured Menu · Prices in ৳ (Editable Placeholders)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
              Fresh From Our Dhaka Kitchen
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter featured desserts"
            className="flex flex-wrap items-center gap-1.5 bg-[#F3ECE2] p-1 rounded-full"
          >
            {(
              [
                { slug: 'all', label: 'All Featured' },
                { slug: 'brownies', label: 'Brownies' },
                { slug: 'chocolates', label: 'Chocolates' },
                { slug: 'dessert-cups', label: 'Dessert Cups' },
                { slug: 'cheesecakes', label: 'Cheesecakes' },
                { slug: 'gift-boxes', label: 'Gift Boxes' },
              ] as { slug: CategorySlug; label: string }[]
            ).map((tab) => (
              <button
                key={tab.slug}
                type="button"
                role="tab"
                aria-selected={featuredFilter === tab.slug}
                onClick={() => setFeaturedFilter(tab.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  featuredFilter === tab.slug
                    ? 'bg-[#3B2314] text-white'
                    : 'text-[#5C3826] hover:text-[#3B2314]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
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
      </section>

      {/* 4. Best Sellers: Our Customer Favorites */}
      <section className="bg-[#FDF9F3] border-y border-[#3B2314]/[0.06] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden bg-white shadow-warm-md aspect-square border border-[#3B2314]/[0.06]">
                <ResilientImage
                  src={BRAND_ASSETS.favoritesMosaic}
                  alt="Sweet Bliss Best Sellers Dessert Assortment"
                  fallbackLabel="Customer Favorites Mosaic"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-between gap-4 shadow-warm-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
                      Most Gifted Combo
                    </p>
                    <p className="font-serif text-base font-bold text-[#3B2314]">
                      Sweet Bliss Tasting Trio Box
                    </p>
                    <p className="text-sm font-bold text-[#5C3826] tabular-nums">
                      {formatTaka(1480)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const trio = PRODUCTS.find((p) => p.id === 'sb-tasting-trio');
                      if (trio) onAddToCart(trio);
                    }}
                    className="bg-[#3B2314] hover:bg-[#5C3826] text-white text-xs font-semibold px-4 py-2.5 rounded-full whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Add Trio
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
                  Best Sellers
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
                  Our Customer Favorites
                </h2>
                <p className="text-base text-[#5C3826] mt-2 leading-relaxed">
                  The homemade treats Dhaka students, families, and gift buyers reorder most—from glossy fudge brownies to hand-rolled truffles.
                </p>
              </div>

              <div className="space-y-3">
                {bestSellers.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-3.5 border border-[#3B2314]/[0.06] shadow-warm-sm flex items-center justify-between gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="flex items-center gap-3.5 text-left min-w-0 flex-1 cursor-pointer"
                    >
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#F3ECE2] shrink-0">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-serif text-base font-bold text-[#3B2314] truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#6E5649] truncate">
                          {item.unitLabel} · ★ {item.rating.toFixed(1)} ({item.reviewCount})
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-bold text-sm text-[#3B2314] tabular-nums">
                        {formatTaka(item.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="px-3.5 py-2 rounded-full bg-[#F3ECE2] hover:bg-[#3B2314] hover:text-white text-[#3B2314] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('shop', 'all')}
                  className="inline-flex items-center gap-2 bg-[#3B2314] hover:bg-[#5C3826] text-white px-6 py-3 rounded-full text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>View All Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={buildWhatsAppUrl('Hello Sweet Bliss! I would like to order from your Customer Favorites menu.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1DA851] hover:opacity-95 text-white px-6 py-3 rounded-full text-sm font-semibold transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Custom Orders Spotlight */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="bg-[#3B2314] text-[#FAF5EF] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-warm-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D8A47F]">
                Custom Orders &amp; Gifting
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                Custom Dessert Boxes for Every Dhaka Celebration
              </h2>
              <p className="text-base text-[#EBD8C8] max-w-xl leading-relaxed">
                From intimate birthday surprises to polished corporate gift baskets, we tailor flavor assortments, ribbon notes, and personalized chocolate messages.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#FAF5EF]">
                {[
                  'Birthday dessert boxes',
                  'Anniversary chocolate boxes',
                  'Personalized chocolate messages',
                  'Custom dessert gift baskets',
                  'Corporate dessert gifts',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D8A47F] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('custom-orders')}
                  className="inline-flex items-center gap-2 bg-[#D8A47F] hover:bg-[#E5B896] text-[#2C1810] px-7 py-3.5 rounded-full text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Request a Custom Order</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={buildWhatsAppUrl('Hello Sweet Bliss! I would like to discuss a custom dessert box or corporate order.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#D8A47F]/50 hover:bg-white/10 text-white px-6 py-3.5 rounded-full text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick Custom Inquiry Card */}
            <div className="lg:col-span-5 bg-[#FAF5EF] text-[#3B2314] rounded-2xl p-6 shadow-warm-md">
              <h3 className="font-serif text-xl font-bold">Quick Custom Inquiry</h3>
              <p className="text-xs text-[#6E5649] mt-1">
                Share your occasion and we&apos;ll follow up with custom box options.
              </p>

              {quickSent ? (
                <div className="mt-5 p-4 rounded-xl bg-white border border-[#D8A47F]/40 space-y-3">
                  <p className="text-sm font-semibold text-[#3B2314]">
                    Inquiry noted for {quickOccasion} ({quickArea})
                  </p>
                  <p className="text-xs text-[#5C3826]">
                    For fastest confirmation, open this summary directly in WhatsApp or fill out the full Custom Order Builder.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Sweet Bliss! I submitted a quick custom inquiry:\nOccasion: ${quickOccasion}\nDhaka Area: ${quickArea}\nPhone: ${quickPhone}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#1DA851] text-white px-4 py-2 rounded-full text-xs font-semibold"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setQuickSent(false);
                        setQuickPhone('');
                      }}
                      className="text-xs font-semibold text-[#5C3826] px-3 py-2 cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickInquiry} className="mt-4 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                      Occasion
                    </label>
                    <select
                      value={quickOccasion}
                      onChange={(e) => setQuickOccasion(e.target.value)}
                      className="w-full bg-white border border-[#3B2314]/15 rounded-xl px-3.5 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                    >
                      <option>Birthday Dessert Box</option>
                      <option>Anniversary Chocolate Box</option>
                      <option>Personalized Chocolate Message</option>
                      <option>Custom Dessert Gift Basket</option>
                      <option>Corporate Dessert Gifts</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                      Dhaka Delivery Zone
                    </label>
                    <select
                      value={quickArea}
                      onChange={(e) => setQuickArea(e.target.value)}
                      className="w-full bg-white border border-[#3B2314]/15 rounded-xl px-3.5 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                    >
                      <option>Gulshan / Banani</option>
                      <option>Dhanmondi / Lalmatia</option>
                      <option>Uttara</option>
                      <option>Bashundhara / Baridhara</option>
                      <option>Mirpur / Other Dhaka Area</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={quickPhone}
                      onChange={(e) => setQuickPhone(e.target.value)}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full bg-white border border-[#3B2314]/15 rounded-xl px-3.5 py-2.5 text-sm text-[#3B2314] placeholder:text-[#6E5649] focus:outline-none focus:border-[#B8621B]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#3B2314] hover:bg-[#5C3826] text-white py-3 rounded-full text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Send Custom Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. About Us / Brand Story */}
      <section className="bg-[#FDF9F3] border-y border-[#3B2314]/[0.06] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden bg-white shadow-warm-md aspect-[4/5] border border-[#3B2314]/[0.06]">
                <ResilientImage
                  src={BRAND_ASSETS.kitchenStory}
                  alt="Sweet Bliss homemade dessert kitchen in Dhaka"
                  fallbackLabel="Sweet Bliss Homemade Kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
                About Sweet Bliss
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314]">
                Made with Love, Shared with Happiness
              </h2>
              <p className="text-base text-[#5C3826] leading-relaxed">
                Sweet Bliss began as a small homemade Dhaka dessert kitchen built around a simple promise: craft every brownie tray, truffle batch, and chilled dessert cup with genuine care and honest ingredients.
              </p>
              <p className="text-sm sm:text-base text-[#6E5649] leading-relaxed">
                Instead of mass-produced premixes, we prepare small, fresh batches using quality cocoa, real butter, creamy cheese fillings, and thoughtful hand-finishing—so every box feels personal whether you&apos;re treating yourself after work or sending a celebration gift across Dhaka.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="bg-white rounded-2xl p-4 border border-[#3B2314]/[0.06] text-center shadow-warm-sm">
                  <p className="font-serif text-2xl font-bold text-[#3B2314]">Small Batch</p>
                  <p className="text-xs text-[#B8621B] font-semibold mt-1">Baked Fresh</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-[#3B2314]/[0.06] text-center shadow-warm-sm">
                  <p className="font-serif text-2xl font-bold text-[#3B2314]">Quality</p>
                  <p className="text-xs text-[#B8621B] font-semibold mt-1">Cocoa &amp; Dairy</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-[#3B2314]/[0.06] text-center shadow-warm-sm">
                  <p className="font-serif text-2xl font-bold text-[#3B2314]">Dhaka</p>
                  <p className="text-xs text-[#B8621B] font-semibold mt-1">Homemade Care</p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8621B] hover:text-[#3B2314] transition-colors cursor-pointer"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Reviews */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
              Customer Reviews
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
              Shared Across Dhaka Moments
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-[#3B2314] tabular-nums">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-4 h-4 fill-[#D8A47F] text-[#B8621B]" />
              ))}
            </div>
            <span>4.9 / 5.0 Sample Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CUSTOMER_REVIEWS.map((rev) => (
            <article
              key={rev.id}
              className="bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#D8A47F] text-[#B8621B]" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#6E5649]">{rev.occasion}</span>
                </div>
                <p className="text-sm text-[#3B2314] leading-relaxed italic">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-[#3B2314]/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F3D5DE] text-[#3B2314] font-bold text-xs flex items-center justify-center">
                    {rev.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#3B2314]">{rev.name}</p>
                    <p className="text-xs text-[#6E5649]">{rev.area}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Dhaka Delivery Information */}
      <section className="bg-[#FDF9F3] border-y border-[#3B2314]/[0.06] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
              Dhaka Delivery Information
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
              Carefully Packed From Our Kitchen to Yours
            </h2>
            <p className="text-sm sm:text-base text-[#5C3826] mt-2">
              Delivery fees and optional pickup coordinates below are editable placeholders you can customize for your Dhaka zones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm">
              <PackageCheck className="w-6 h-6 text-[#B8621B] mb-3" />
              <h3 className="font-serif text-lg font-bold text-[#3B2314]">
                Freshly Prepared Batches
              </h3>
              <p className="text-sm text-[#5C3826] mt-2 leading-relaxed">
                Every order is baked and set in fresh daily batches so brownies stay fudgy and mousse cups stay airy.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm">
              <ShieldCheck className="w-6 h-6 text-[#B8621B] mb-3" />
              <h3 className="font-serif text-lg font-bold text-[#3B2314]">
                Protective Packaging
              </h3>
              <p className="text-sm text-[#5C3826] mt-2 leading-relaxed">
                Cushioned boxes and temperature-conscious chilled liners help protect truffles and cheesecakes in Dhaka traffic.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm">
              <MessageCircle className="w-6 h-6 text-[#B8621B] mb-3" />
              <h3 className="font-serif text-lg font-bold text-[#3B2314]">
                WhatsApp Order Updates
              </h3>
              <p className="text-sm text-[#5C3826] mt-2 leading-relaxed">
                Receive direct confirmation, rider dispatch notice, and delivery ETA updates on WhatsApp ({WHATSAPP_DISPLAY_NUMBER}).
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm">
              <MapPin className="w-6 h-6 text-[#B8621B] mb-3" />
              <h3 className="font-serif text-lg font-bold text-[#3B2314]">
                Optional Dhaka Pickup
              </h3>
              <p className="text-sm text-[#5C3826] mt-2 leading-relaxed">
                Pickup placeholder: Schedule a collection slot at our Dhaka kitchen location (editable address &amp; fee placeholder at checkout).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. WhatsApp Quick Order Callout */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-[#3B2314] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-warm-md">
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl font-bold">
              Prefer Ordering Directly on WhatsApp?
            </h3>
            <p className="text-sm text-[#EBD8C8]">
              Message us for same-day batch availability, custom gift notes, or Dhaka delivery coordination ({WHATSAPP_DISPLAY_NUMBER}).
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Hello Sweet Bliss! I would like to order homemade desserts for delivery in Dhaka.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1DA851] hover:opacity-95 text-white px-6 py-3.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Order via WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
};
