import React, { useState } from 'react';

export type CompanyType = 'PARAMOUNT' | 'WBD' | 'NETFLIX';

interface CompanyLogoProps {
  company: CompanyType;
  height?: number; // default 72
  className?: string;
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({
  company,
  height = 72,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);

  // Preferred image paths in order for each position
  // Left: Paramount | Center: Warner Bros. Discovery | Right: Netflix
  const imageSources: Record<CompanyType, string[]> = {
    PARAMOUNT: [
      'paramount-removebg-preview.png',
      '/paramount-removebg-preview.png',
      './paramount-removebg-preview.png',
      '1000237162.png',
      '/1000237162.png',
    ],
    WBD: [
      'warner-bros-entertainment-logo-removebg-preview.png',
      '/warner-bros-entertainment-logo-removebg-preview.png',
      './warner-bros-entertainment-logo-removebg-preview.png',
      'warner-bros-entertainment-logo-...-removebg-preview.png',
      '/warner-bros-entertainment-logo-...-removebg-preview.png',
      '1000237165.png',
      '/1000237165.png',
    ],
    NETFLIX: [
      'netflix-removebg-preview.png',
      '/netflix-removebg-preview.png',
      './netflix-removebg-preview.png',
      '1000237159.png',
      '/1000237159.png',
    ],
  };

  const [srcIndex, setSrcIndex] = useState(0);
  const currentSources = imageSources[company];

  const handleImageError = () => {
    if (srcIndex < currentSources.length - 1) {
      setSrcIndex(srcIndex + 1);
    } else {
      setImageError(true);
    }
  };

  const companyLabels: Record<CompanyType, string> = {
    PARAMOUNT: 'Paramount Pictures Logo',
    WBD: 'Warner Bros. Discovery Logo',
    NETFLIX: 'Netflix Logo',
  };

  if (!imageError) {
    return (
      <img
        src={currentSources[srcIndex]}
        alt={companyLabels[company]}
        referrerPolicy="no-referrer"
        className={`object-contain transition-transform duration-200 drop-shadow-md select-none ${className}`}
        style={{
          height: `${height}px`,
          maxHeight: `${height}px`,
          width: 'auto',
        }}
        onError={handleImageError}
      />
    );
  }

  // Graceful fallback stylized badge if image fails to load
  if (company === 'PARAMOUNT') {
    return (
      <div
        className={`rounded-full bg-[#1a3a6b] border border-[#4a90d9]/60 flex flex-col items-center justify-center text-center shadow-lg shadow-[#1a3a6b]/30 select-none ${className}`}
        style={{ height: `${height}px`, width: `${height}px` }}
      >
        <span className="text-[10px] sm:text-[11px] font-cinzel font-bold text-[#f0f0f0] leading-tight tracking-wider">
          PARAMOUNT
        </span>
      </div>
    );
  }

  if (company === 'WBD') {
    return (
      <div
        className={`rounded-xl bg-[#12121a] border-2 border-[#c9a84c] flex flex-col items-center justify-center text-center shadow-lg shadow-[#c9a84c]/20 select-none ${className}`}
        style={{ height: `${height}px`, width: `${Math.round(height * 0.95)}px` }}
      >
        <span className="text-xs sm:text-sm font-cinzel font-black text-[#c9a84c] leading-none tracking-widest">
          WB
        </span>
        <span className="text-[8px] font-inter text-[#888899] uppercase tracking-tighter mt-0.5">
          Discovery
        </span>
      </div>
    );
  }

  return (
    <div
      className={`rounded-lg bg-[#e50914] flex flex-col items-center justify-center text-center shadow-lg shadow-[#e50914]/30 select-none ${className}`}
      style={{ height: `${height}px`, width: `${Math.round(height * 1.1)}px` }}
    >
      <span className="text-sm sm:text-base font-bebas font-black text-white tracking-widest">
        NETFLIX
      </span>
    </div>
  );
};
