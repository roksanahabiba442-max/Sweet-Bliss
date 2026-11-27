import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Product } from '../types';
import { formatTaka } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = PRODUCTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q)
  ).slice(0, 6);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#2C1810]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search Sweet Bliss menu"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-2xl bg-[#FAF5EF] rounded-3xl shadow-warm-lg border border-[#3B2314]/10 overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#3B2314]/10">
          <Search className="w-5 h-5 text-[#B8621B] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brownies, chocolate truffles, mousse cups, gift boxes..."
            className="flex-1 text-sm text-[#3B2314] placeholder:text-[#6E5649] bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full hover:bg-[#F3ECE2] flex items-center justify-center text-[#3B2314] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 max-h-96 overflow-y-auto space-y-2">
          {matches.length === 0 ? (
            <p className="text-center text-sm text-[#6E5649] py-8">
              No desserts found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            matches.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectProduct(item);
                  onClose();
                }}
                className="w-full flex items-center justify-between gap-4 p-3 rounded-2xl bg-white hover:bg-[#F9EAEF]/50 transition-colors text-left cursor-pointer border border-[#3B2314]/[0.05]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F3ECE2] shrink-0">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-base font-bold text-[#3B2314] truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#6E5649] truncate">
                      {item.categoryLabel} · {item.unitLabel}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold text-[#3B2314] tabular-nums shrink-0">
                  {formatTaka(item.price)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
