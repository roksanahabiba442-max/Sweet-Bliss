import React from 'react';
import { ArrowRight, HeartHandshake, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalog';
import { ViewId } from '../types';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface AboutViewProps {
  onNavigate: (view: ViewId) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
            Our Dhaka Kitchen Story
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#3B2314] leading-tight">
            Made with Love, Shared with Happiness
          </h1>
          <p className="text-base sm:text-lg text-[#5C3826] leading-relaxed">
            Sweet Bliss is a homemade dessert, brownie, and handmade chocolate brand born in Dhaka, Bangladesh—crafted for everyday joy and meaningful gifting.
          </p>
          <p className="text-sm sm:text-base text-[#6E5649] leading-relaxed">
            Whether it&apos;s a box of warm-hearted brownies shared with friends after class, a chilled chocolate mousse cup after a long workday, or a ribbon-tied truffle box for an anniversary, we prepare every order in small batches with genuine attention to texture, richness, and presentation.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 bg-[#3B2314] hover:bg-[#5C3826] text-white px-7 py-3.5 rounded-full text-sm font-semibold cursor-pointer"
            >
              <span>Explore Our Desserts</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppUrl('Hello Sweet Bliss! I would love to learn more about your homemade desserts in Dhaka.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1DA851] text-white px-6 py-3.5 rounded-full text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat With Us</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-3xl overflow-hidden bg-white shadow-warm-md aspect-[4/3] border border-[#3B2314]/[0.06]">
            <ResilientImage
              src={BRAND_ASSETS.kitchenStory}
              alt="Sweet Bliss homemade dessert preparation in Dhaka"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-2.5">
          <Sparkles className="w-6 h-6 text-[#B8621B]" />
          <h2 className="font-serif text-xl font-bold text-[#3B2314]">
            Honest Ingredients
          </h2>
          <p className="text-sm text-[#5C3826] leading-relaxed">
            Rich dark chocolate, cultured butter, real cream cheese, and freshly whipped cream—prepared without shortcuts or harsh preservatives.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-2.5">
          <HeartHandshake className="w-6 h-6 text-[#B8621B]" />
          <h2 className="font-serif text-xl font-bold text-[#3B2314]">
            Thoughtful Gifting
          </h2>
          <p className="text-sm text-[#5C3826] leading-relaxed">
            Every gift box can include custom ribbon wrapping, personalized chocolate plaques, and handwritten greeting messages.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-2.5">
          <MessageCircle className="w-6 h-6 text-[#B8621B]" />
          <h2 className="font-serif text-xl font-bold text-[#3B2314]">
            Personal Dhaka Service
          </h2>
          <p className="text-sm text-[#5C3826] leading-relaxed">
            Direct WhatsApp coordination ensures your brownies, truffles, and chilled dessert cups arrive fresh and intact across Dhaka.
          </p>
        </div>
      </section>
    </div>
  );
};
