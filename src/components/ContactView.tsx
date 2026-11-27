import React, { useState } from 'react';
import { CheckCircle2, Facebook, Instagram, MapPin, MessageCircle, Clock } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';

export const ContactView: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="max-w-2xl pb-8 border-b border-[#3B2314]/10">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
          Get in Touch · Dhaka, Bangladesh
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
          Contact Sweet Bliss
        </h1>
        <p className="text-sm sm:text-base text-[#5C3826] mt-2">
          Questions about today&apos;s dessert batch, Dhaka delivery coverage, or custom gift boxes? Reach us directly on WhatsApp or send a message below.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#3B2314]">
              Direct Ordering &amp; Socials
            </h2>

            <a
              href={buildWhatsAppUrl('Hello Sweet Bliss! I have a question about your desserts in Dhaka.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1DA851] hover:opacity-95 text-white py-3.5 px-6 rounded-full text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
            </a>

            <div className="space-y-3 pt-2 text-sm text-[#5C3826]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B8621B] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#3B2314]">Dhaka Pickup &amp; Kitchen</p>
                  <p className="text-xs text-[#6E5649]">
                    Dhaka, Bangladesh (Editable street address placeholder for pickup)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#B8621B] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#3B2314]">Order &amp; Dispatch Hours</p>
                  <p className="text-xs text-[#6E5649]">Daily · 10:00 AM – 9:00 PM (Editable schedule)</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-3 border-t border-[#3B2314]/10">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF5EF] hover:bg-[#F3D5DE] text-xs font-semibold text-[#3B2314] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF5EF] hover:bg-[#F3D5DE] text-xs font-semibold text-[#3B2314] transition-colors"
              >
                <Facebook className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#3B2314]/[0.06] shadow-warm-sm">
          {sent ? (
            <div className="py-6 space-y-4">
              <div className="flex items-center gap-3 text-[#1DA851]">
                <CheckCircle2 className="w-6 h-6" />
                <h2 className="font-serif text-2xl font-bold text-[#3B2314]">
                  Message Noted
                </h2>
              </div>
              <p className="text-sm text-[#5C3826]">
                Thank you, {name}. You can also forward this note straight to WhatsApp for an immediate reply.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(`Hello Sweet Bliss! Message from ${name} (${contact}):\n${message}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1DA851] text-white px-5 py-2.5 rounded-full text-xs font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#FAF5EF] text-xs font-semibold text-[#3B2314] cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#3B2314]">
                Send Us a Note
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                    Phone or Email *
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+880 17XX-XXXXXX or email"
                    className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what desserts or custom boxes you're looking for..."
                  className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                />
              </div>
              <button
                type="submit"
                className="bg-[#3B2314] hover:bg-[#5C3826] text-white px-7 py-3 rounded-full text-sm font-semibold cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
