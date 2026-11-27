import React from 'react';
import { X } from 'lucide-react';
import { POLICIES } from '../data/catalog';
import { PolicyKey } from '../types';

interface PolicyModalProps {
  policyKey: PolicyKey | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyKey, onClose }) => {
  if (!policyKey) return null;
  const policy = POLICIES[policyKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C1810]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={policy.title}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-xl bg-white rounded-3xl shadow-warm-lg border border-[#3B2314]/10 overflow-hidden">
        <div className="px-6 py-5 bg-[#FAF5EF] border-b border-[#3B2314]/10 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
              {policy.updated}
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#3B2314]">
              {policy.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy modal"
            className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center text-[#3B2314] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          {policy.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="font-serif text-base font-bold text-[#3B2314]">
                {section.heading}
              </h3>
              <p className="text-sm text-[#5C3826] leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-[#FAF5EF] border-t border-[#3B2314]/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#3B2314] text-white text-xs font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
