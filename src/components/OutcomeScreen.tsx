import React, { useState } from 'react';
import { GameState } from '../types';
import { getOutcomeScreenCopy } from '../data/copy';
import { DecisionLogModal } from './DecisionLogModal';
import { CreditsFooter } from './CreditsFooter';
import { RotateCcw, ListOrdered } from 'lucide-react';

interface OutcomeScreenProps {
  gameState: GameState;
  onPlayAgain: () => void;
  onOpenInspector?: () => void;
}

export const OutcomeScreen: React.FC<OutcomeScreenProps> = ({
  gameState,
  onPlayAgain,
  onOpenInspector,
}) => {
  const [isLogOpen, setIsLogOpen] = useState(false);
  const copy = getOutcomeScreenCopy(gameState);

  const isParamountWinner = copy.winnerDisplay === 'PARAMOUNT';
  const isNetflixWinner = copy.winnerDisplay === 'NETFLIX';

  // Status Banner styling
  let bannerColorClass = 'text-[#4a90d9] border-[#4a90d9]/30 bg-[#4a90d9]/10';
  if (copy.bannerVariant === 'netflix') {
    bannerColorClass = 'text-[#ff4d4d] border-[#ff4d4d]/30 bg-[#ff4d4d]/10';
  } else if (copy.bannerVariant === 'gold') {
    bannerColorClass = 'text-[#c9a84c] border-[#c9a84c]/30 bg-[#c9a84c]/10';
  } else if (copy.bannerVariant === 'danger') {
    bannerColorClass = 'text-[#e74c3c] border-[#e74c3c]/30 bg-[#e74c3c]/10';
  }

  return (
    <div className="w-full max-w-[760px] mx-auto py-8 px-4 flex flex-col items-center justify-center text-center space-y-6 screen-fade-in text-[#f0f0f0]">
      {/* Top Status Banner */}
      <div className="space-y-3">
        <span
          className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] uppercase border ${bannerColorClass}`}
        >
          {copy.statusBanner}
        </span>
        <div className="space-y-1">
          <span className="text-xs uppercase tracking-widest text-[#888899] font-medium block">
            Winner
          </span>
          <h1
            className="font-cinzel text-3xl sm:text-5xl font-extrabold tracking-wider leading-tight drop-shadow-md"
            style={{ color: copy.winnerColor }}
          >
            {copy.winnerDisplay}
          </h1>
        </div>
      </div>

      {/* Final Price Card */}
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl py-5 px-8 sm:px-12 shadow-2xl w-full max-w-[480px]">
        <span className="text-[11px] font-inter uppercase tracking-[0.2em] text-[#888899] font-semibold block mb-1">
          Final Acquisition Price
        </span>
        <div className="font-bebas text-3xl sm:text-4xl text-[#c9a84c] tracking-wider leading-none">
          {copy.finalPriceLabel}
        </div>
      </div>

      {/* Headline & Flavor Text Card */}
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6 sm:p-8 text-left w-full shadow-xl space-y-5 max-w-[640px]">
        <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-[#f0f0f0] tracking-wide border-b border-[#1e1e2e] pb-3">
          {copy.headline}
        </h2>

        {/* Flavor text */}
        <p className="font-inter text-sm sm:text-[15px] text-[#f0f0f0] leading-relaxed whitespace-pre-line">
          {copy.flavorText}
        </p>

        {/* Consequence Badge (if present) */}
        {copy.consequenceBadge && (
          <div className="pt-2">
            {copy.consequenceBadge.type === 'overpaid' && (
              <div
                className="border border-[#e50914] rounded-lg p-4 flex items-center justify-center gap-3 text-center"
                style={{ backgroundColor: 'rgba(229, 9, 20, 0.13)' }}
              >
                <span className="text-xl select-none">⚠️</span>
                <span className="font-cinzel text-xs sm:text-sm font-bold text-[#e50914] tracking-wider">
                  {copy.consequenceBadge.text}
                </span>
              </div>
            )}

            {copy.consequenceBadge.type === 'regulatory' && (
              <div className="border border-[#c9a84c] bg-[#c9a84c]/10 rounded-lg p-4 flex items-start gap-3 text-left">
                <span className="text-2xl select-none">⚖️</span>
                <div className="space-y-0.5">
                  <span className="font-cinzel text-xs font-bold text-[#c9a84c] tracking-wider block">
                    {copy.consequenceBadge.text}
                  </span>
                  <span className="font-inter text-xs text-[#d4af37]">
                    {copy.consequenceBadge.sub}
                  </span>
                </div>
              </div>
            )}

            {copy.consequenceBadge.type === 'collapsed' && (
              <div className="border border-[#e74c3c] bg-[#e74c3c]/10 rounded-lg p-4 flex items-start gap-3 text-left">
                <span className="text-2xl select-none">⚠️</span>
                <div className="space-y-0.5">
                  <span className="font-cinzel text-xs font-bold text-[#e74c3c] tracking-wider block">
                    {copy.consequenceBadge.text}
                  </span>
                  {copy.consequenceBadge.sub && (
                    <span className="font-inter text-xs text-[#ff7675]">
                      {copy.consequenceBadge.sub}
                    </span>
                  )}
                </div>
              </div>
            )}

            {copy.consequenceBadge.type === 'tiebreak' && (
              <div className="border border-[#c9a84c]/60 bg-[#c9a84c]/5 rounded-lg py-2.5 px-4 text-center">
                <span className="font-cinzel text-xs font-bold text-[#c9a84c] tracking-wider block">
                  {copy.consequenceBadge.text}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Dynamic Scenario Closing Line */}
        {copy.closingMessage && (
          <div className="border-t border-[#1e1e2e] pt-4 text-center">
            <p
              className={`${
                copy.closingMessage.font === 'cinzel' ? 'font-cinzel font-bold' : 'font-inter font-medium'
              } ${
                copy.closingMessage.size === '18px' ? 'text-[18px]' : 'text-[16px]'
              } tracking-wide leading-relaxed whitespace-pre-line`}
              style={{ color: copy.closingMessage.color }}
            >
              {copy.closingMessage.text}
            </p>
          </div>
        )}

        {/* Strategic Note */}
        <div className="border-t border-[#1e1e2e] pt-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c9a84c] block mb-1">
            Strategic Analysis
          </span>
          <p className="font-inter text-xs sm:text-sm text-[#888899] italic leading-relaxed whitespace-pre-line">
            {copy.strategicNote}
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full max-w-[500px]">
        {/* Play Again (gold outlined) */}
        <button
          id="btn-play-again"
          onClick={onPlayAgain}
          className="w-full sm:w-1/2 px-6 py-4 bg-transparent border-2 border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c]/15 active:bg-[#c9a84c]/25 rounded font-cinzel text-[15px] font-bold tracking-wider transition-all duration-150 cursor-pointer inline-flex items-center justify-center gap-2 shadow-lg shadow-[#c9a84c]/10"
        >
          <RotateCcw className="w-4 h-4" />
          <span>PLAY AGAIN</span>
        </button>

        {/* View Decision Log (subtle) */}
        <button
          id="btn-view-decision-log"
          onClick={() => setIsLogOpen(true)}
          className="w-full sm:w-1/2 px-6 py-4 bg-transparent border border-[#1e1e2e] hover:border-[#888899] text-[#888899] hover:text-[#f0f0f0] hover:bg-white/5 active:scale-98 rounded font-inter text-[15px] font-medium transition-all duration-150 cursor-pointer inline-flex items-center justify-center gap-2"
        >
          <ListOrdered className="w-4 h-4 text-[#c9a84c]" />
          <span>VIEW DECISION LOG</span>
        </button>
      </div>

      {/* Credits Footer */}
      <CreditsFooter />

      {/* Decision Log Modal */}
      <DecisionLogModal
        isOpen={isLogOpen}
        onClose={() => setIsLogOpen(false)}
        path={gameState.path}
        endScenarioTitle={copy.endScenarioName}
        finalPriceLabel={copy.finalPriceLabel}
        totalRounds={gameState.currentRound}
      />
    </div>
  );
};
