import React from 'react';
import { CompanyLogo } from './CompanyLogo';
import { ChevronRight } from 'lucide-react';
import { LANDING_COPY } from '../data/copy';
import { CreditsFooter } from './CreditsFooter';

interface LandingScreenProps {
  onBegin: () => void;
  onOpenDevAccess: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onBegin, onOpenDevAccess }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden bg-[#0a0a0f] text-[#f0f0f0]">
      {/* Deep Blue Radial Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a3a6b]/25 via-[#0a0a0f]/80 to-[#0a0a0f] pointer-events-none" />

      <div className="max-w-2xl w-full mx-auto text-center relative z-10 space-y-8 screen-fade-in">
        {/* Three Corporate Logos Horizontal */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 py-4">
          <div className="transform hover:scale-105 transition-transform">
            <CompanyLogo company="PARAMOUNT" height={96} className="h-16 sm:h-24" />
          </div>
          <div className="transform hover:scale-105 transition-transform">
            <CompanyLogo company="WBD" height={96} className="h-16 sm:h-24" />
          </div>
          <div className="transform hover:scale-105 transition-transform">
            <CompanyLogo company="NETFLIX" height={96} className="h-16 sm:h-24" />
          </div>
        </div>

        {/* Title and Subtitle */}
        <div className="space-y-3">
          <h1 className="font-cinzel text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#c9a84c] tracking-wider leading-tight drop-shadow-md">
            {LANDING_COPY.title}
          </h1>
          <p className="font-inter text-sm sm:text-base text-[#888899] font-medium tracking-wide">
            {LANDING_COPY.subtitle}
          </p>
        </div>

        {/* Narrative & Stakes Teaser */}
        <div className="bg-[#12121a]/90 border border-[#1e1e2e] rounded-xl p-6 max-w-lg mx-auto text-sm text-[#f0f0f0] space-y-2 leading-relaxed backdrop-blur-sm shadow-xl whitespace-pre-line font-inter">
          {LANDING_COPY.body}
        </div>

        {/* Begin Acquisition CTA */}
        <div className="space-y-3 pt-2">
          <button
            id="begin-acquisition-btn"
            onClick={onBegin}
            className="group px-8 sm:px-12 py-4 bg-transparent border-2 border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c]/15 active:bg-[#c9a84c]/25 rounded font-cinzel text-base sm:text-lg font-bold tracking-widest transition-all duration-200 cursor-pointer inline-flex items-center gap-3 shadow-lg shadow-[#c9a84c]/10"
          >
            <span>{LANDING_COPY.button}</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-[#c9a84c]" />
          </button>

          <p className="font-inter text-xs text-[#888899] tracking-wider">
            {LANDING_COPY.finePrint}
          </p>
        </div>

        {/* Credits Footer */}
        <CreditsFooter />

        {/* Hidden Developer Access Link */}
        <div className="pt-2 text-center">
          <button
            type="button"
            onClick={onOpenDevAccess}
            className="font-inter text-[10px] text-[#1e1e2e] hover:text-[#33334d] transition-colors cursor-pointer select-none"
          >
            Developer Access
          </button>
        </div>
      </div>
    </div>
  );
};
