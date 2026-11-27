import React, { useState } from 'react';
import { Check, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { CategorySlug, PolicyKey, ViewId } from '../types';
import { BRAND_ASSETS } from '../data/catalog';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (view: ViewId, category?: CategorySlug) => void;
  onOpenPolicy: (policy: PolicyKey) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPolicy }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#F3ECE2] text-[#3B2314] border-t border-[#3B2314]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src={BRAND_ASSETS.logo}
                alt="Sweet Bliss"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover border border-[#D8A47F]/50"
              />
              <span className="font-serif text-2xl font-bold text-[#3B2314]">
                Sweet Bliss
              </span>
            </div>
            <p className="font-serif italic text-base text-[#B8621B]">
              &ldquo;A Little Sweetness in Every Moment&rdquo;
            </p>
            <p className="text-sm text-[#5C3826] leading-relaxed max-w-sm">
              Homemade brownies, handmade chocolates, dessert cups, mini cheesecakes, and curated gift boxes crafted fresh in Dhaka, Bangladesh.
            </p>

            <div className="pt-2 space-y-1 text-sm text-[#5C3826]">
              <p className="font-semibold text-[#3B2314]">Dhaka Home Kitchen &amp; Contact</p>
              <p>Pickup Area: Dhaka (Editable address placeholder)</p>
              <p>WhatsApp &amp; Orders: {WHATSAPP_DISPLAY_NUMBER}</p>
              <p>Email: hello@sweetbliss-dhaka.example</p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sweet Bliss on Instagram"
                className="w-10 h-10 rounded-full bg-white text-[#3B2314] hover:bg-[#F3D5DE] flex items-center justify-center transition-colors shadow-warm-sm"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sweet Bliss on Facebook"
                className="w-10 h-10 rounded-full bg-white text-[#3B2314] hover:bg-[#F3D5DE] flex items-center justify-center transition-colors shadow-warm-sm"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl('Hello Sweet Bliss! I would like to connect regarding an order in Dhaka.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sweet Bliss on WhatsApp"
                className="inline-flex items-center gap-1.5 px-4 h-10 rounded-full bg-[#1DA851] text-white text-xs font-semibold hover:opacity-95 transition-opacity shadow-warm-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-base font-semibold text-[#3B2314]">Shop</h3>
            <ul className="space-y-2 text-sm text-[#5C3826]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', 'all')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  All Desserts
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', 'brownies')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Brownies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', 'chocolates')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Handmade Chocolates
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', 'dessert-cups')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Dessert Cups
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', 'cheesecakes')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Mini Cheesecakes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', 'gift-boxes')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Gift Boxes
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support & Policies */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-base font-semibold text-[#3B2314]">
              Customer Support &amp; Policies
            </h3>
            <ul className="space-y-2 text-sm text-[#5C3826]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('custom-orders')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Custom &amp; Corporate Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  About Sweet Bliss
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('delivery')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Delivery Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('refund')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Refund &amp; Cancellation Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('terms')}
                  className="hover:text-[#B8621B] transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-base font-semibold text-[#3B2314]">
              Fresh Batch Newsletter
            </h3>
            <p className="text-sm text-[#5C3826] leading-relaxed">
              Get weekend dessert batch alerts, seasonal gift box previews, and Dhaka delivery slots.
            </p>
            {subscribed ? (
              <div className="p-4 rounded-2xl bg-white border border-[#D8A47F]/50 flex items-start gap-2.5 text-sm text-[#3B2314]">
                <Check className="w-4 h-4 text-[#1DA851] shrink-0 mt-0.5" />
                <span>You&apos;re subscribed to Sweet Bliss batch updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#3B2314]/15 text-sm text-[#3B2314] placeholder:text-[#6E5649] focus:outline-none focus:border-[#B8621B]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 px-5 rounded-full bg-[#3B2314] hover:bg-[#5C3826] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#3B2314]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C3826]">
          <p>
            © {new Date().getFullYear()} Sweet Bliss · Dhaka, Bangladesh. All rights reserved.
          </p>
          <p className="tabular-nums">
            Accepted Channels (Prototype): Cash on Delivery · bKash · Nagad · Cards
          </p>
        </div>
      </div>
    </footer>
  );
};
