import React, { useState } from 'react';
import { CakeSlice } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3ECE2] via-[#F9EAEF] to-[#EBD8C8] text-[#5C3826] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-[#FFFFFF]/80 flex items-center justify-center mb-3 shadow-warm-sm">
          <CakeSlice className="w-6 h-6 text-[#B8621B]" />
        </div>
        <span className="font-serif text-sm font-semibold text-[#3B2314]">
          {fallbackLabel || alt}
        </span>
        <span className="text-xs text-[#6E5649] mt-1">Sweet Bliss · Dhaka</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
