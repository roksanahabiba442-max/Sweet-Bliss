import React, { useState } from 'react';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  MessageCircle,
} from 'lucide-react';
import { CategorySlug, ViewId } from '../types';
import { BRAND_ASSETS } from '../data/catalog';
import { buildWhatsAppUrl, formatTaka } from '../utils/whatsapp';

interface HeaderProps {
  currentView: ViewId;
  activeShopCategory: CategorySlug;
  cartCount: number;
  cartSubtotal: number;
  wishlistCount: number;
  onNavigate: (view: ViewId, category?: CategorySlug) => void;
  onOpenSearch: () => void;
  onOpenCartDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  activeShopCategory,
  cartCount,
  cartSubtotal,
  wishlistCount,
  onNavigate,
  onOpenSearch,
  onOpenCartDrawer,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    label: string;
    view: ViewId;
    category?: CategorySlug;
    isActive: boolean;
  }[] = [
    { label: 'Home', view: 'home', isActive: currentView === 'home' },
    {
      label: 'Shop',
      view: 'shop',
      category: 'all',
      isActive:
        currentView === 'shop' &&
        activeShopCategory !== 'chocolates' &&
        activeShopCategory !== 'gift-boxes',
    },
    {
      label: 'Chocolates',
      view: 'shop',
      category: 'chocolates',
      isActive: currentView === 'shop' && activeShopCategory === 'chocolates',
    },
    {
      label: 'Dessert Boxes',
      view: 'shop',
      category: 'gift-boxes',
      isActive: currentView === 'shop' && activeShopCategory === 'gift-boxes',
    },
    {
      label: 'Custom Orders',
      view: 'custom-orders',
      isActive: currentView === 'custom-orders',
    },
    { label: 'About Us', view: 'about', isActive: currentView === 'about' },
  ];

  const handleNavClick = (view: ViewId, category?: CategorySlug) => {
    setMobileMenuOpen(false);
    onNavigate(view, category);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF5EF]/95 backdrop-blur-md border-b border-[#3B2314]/10">
      {showAnnouncement && (
        <div className="bg-[#3B2314] text-[#FAF5EF] px-4 py-1.5 text-xs flex items-center justify-center relative">
          <p className="text-center pr-6 truncate">
            Fresh homemade batches across Dhaka · Order custom boxes or chat on WhatsApp for today&apos;s batch
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-[#D8A47F] hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#3B2314] hover:bg-[#F3ECE2] transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B8621B] rounded-lg"
          >
            <img
              src={BRAND_ASSETS.logo}
              alt="Sweet Bliss"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover border border-[#D8A47F]/40"
            />
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#3B2314]">
              Sweet Bliss
            </span>
          </button>
        </div>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.view, item.category)}
              className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                item.isActive
                  ? 'text-[#3B2314] font-semibold border-[#B8621B]'
                  : 'text-[#5C3826] border-transparent hover:text-[#3B2314] hover:border-[#D8A47F]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Commerce actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search desserts"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#3B2314] hover:bg-[#F3ECE2] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('account')}
            aria-label="Wishlist and account"
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#3B2314] hover:bg-[#F3ECE2] transition-colors cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F3D5DE] text-[#3B2314] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCartDrawer}
            aria-label="Open shopping cart"
            className="inline-flex items-center gap-2 bg-[#3B2314] hover:bg-[#5C3826] text-white px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-warm-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="tabular-nums">
              {cartCount > 0 ? `${formatTaka(cartSubtotal)} · ${cartCount}` : 'Cart (0)'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('account')}
            aria-label="Customer account"
            className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center text-[#3B2314] hover:bg-[#F3ECE2] transition-colors cursor-pointer"
          >
            <User className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FDF9F3] border-t border-[#3B2314]/10 px-4 py-4 space-y-1 shadow-warm-md">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.view, item.category)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between ${
                item.isActive
                  ? 'bg-[#3B2314] text-white'
                  : 'text-[#3B2314] hover:bg-[#F3ECE2]'
              }`}
            >
              <span>{item.label}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
              currentView === 'contact'
                ? 'bg-[#3B2314] text-white'
                : 'text-[#3B2314] hover:bg-[#F3ECE2]'
            }`}
          >
            Contact Us
          </button>
          <div className="pt-2 border-t border-[#3B2314]/10 flex gap-2">
            <a
              href={buildWhatsAppUrl('Hello Sweet Bliss! I would like to inquire about ordering desserts in Dhaka.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1DA851] text-white py-3 px-4 rounded-full text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
