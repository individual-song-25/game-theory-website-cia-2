import React from 'react';
import { GameState } from '../types';
import { getPublicScreenCopy } from '../data/copy';
import { ArrowRight } from 'lucide-react';

interface PublicScreenProps {
  gameState: GameState;
  onProceedToHandoff: () => void;
}

export const PublicScreen: React.FC<PublicScreenProps> = ({
  gameState,
  onProceedToHandoff,
}) => {
  const copy = getPublicScreenCopy(gameState);

  const isParamountHolder = gameState.bidHolder === 'PARAMOUNT';
  const isNetflixHolder = gameState.bidHolder === 'NETFLIX';

  return (
    <div className="w-full max-w-[760px] mx-auto py-8 px-4 flex flex-col items-center justify-center text-center space-y-8 screen-fade-in">
      {/* Round Badge & Announcement */}
      <div className="space-y-2">
        <span className="font-cinzel text-xs sm:text-sm text-[#c9a84c] tracking-[0.25em] font-bold block">
          {copy.roundBadge}
        </span>
        <h2 className="font-cinzel text-2xl sm:text-[32px] font-bold text-[#f0f0f0] tracking-wide">
          {copy.headline}
        </h2>
      </div>

      {/* Narrative Paragraph */}
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6 sm:p-8 max-w-[620px] shadow-xl text-left">
        <p className="font-inter text-sm sm:text-[15px] text-[#f0f0f0] leading-relaxed whitespace-pre-line">
          {copy.body}
        </p>
      </div>

      {/* Current Bid Display */}
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl py-6 px-8 sm:px-12 shadow-2xl w-full max-w-[480px] space-y-2">
        <span className="text-[11px] font-inter uppercase tracking-widest text-[#888899] font-semibold block">
          Current Standing Bid
        </span>
        <div className="font-bebas text-3xl sm:text-[38px] text-[#c9a84c] tracking-wider leading-none">
          {copy.currentBidLabel}
        </div>
      </div>

      {/* Proceed Button */}
      <div className="pt-2 space-y-3">
        {copy.proceedLabel && (
          <p className="font-inter text-xs text-[#888899] tracking-wider">
            {copy.proceedLabel}
          </p>
        )}
        <button
          id="proceed-to-handoff-btn"
          onClick={onProceedToHandoff}
          className="group px-10 py-4 bg-transparent border-2 border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c]/15 active:bg-[#c9a84c]/25 rounded font-cinzel text-[15px] font-bold tracking-widest transition-all duration-150 cursor-pointer inline-flex items-center gap-2.5 shadow-lg shadow-[#c9a84c]/10"
        >
          <span>{copy.buttonText}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
