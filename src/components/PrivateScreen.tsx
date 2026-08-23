import React, { useState } from 'react';
import { GameState } from '../types';
import { getPrivateScreenCopy } from '../data/copy';
import { CountdownTimer } from './CountdownTimer';
import { ChevronDown, ChevronUp, Lock } from 'lucide-react';

interface PrivateScreenProps {
  gameState: GameState;
  onSelectAction: (action: string) => void;
}

export const PrivateScreen: React.FC<PrivateScreenProps> = ({
  gameState,
  onSelectAction,
}) => {
  const [intelOpen, setIntelOpen] = useState(false);

  const isParamount = gameState.currentPlayer === 'PARAMOUNT';
  const copy = getPrivateScreenCopy(gameState, gameState.timerSeconds);

  return (
    <div className="w-full max-w-[760px] mx-auto py-6 px-4 space-y-6 screen-fade-in text-[#f0f0f0]">
      {/* Top Bar: Player Identity Badge & Current Bid */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#1e1e2e] pb-4">
        {/* Player Badge */}
        <div>
          <span
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
              isParamount
                ? 'bg-[#1a3a6b] text-[#4a90d9] border border-[#4a90d9]/40'
                : 'bg-[#e50914] text-[#f0f0f0] border border-[#ff4d4d]/40'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            {copy.playerBadge}
          </span>
        </div>

        {/* Current Bid Summary */}
        <div className="text-left sm:text-right">
          <span className="text-[10px] text-[#888899] uppercase tracking-wider block font-semibold">
            Current Bid
          </span>
          <span className="font-bebas text-2xl sm:text-3xl text-[#c9a84c] tracking-wide block leading-none pt-0.5">
            {copy.currentBidLabel}
          </span>
        </div>
      </div>

      {/* Situation Narrative */}
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6 sm:p-7 shadow-xl">
        <p className="font-inter text-sm sm:text-[15px] text-[#f0f0f0] leading-relaxed whitespace-pre-line">
          {copy.situation}
        </p>
      </div>

      {/* Timer Display (if active) */}
      {gameState.timerActive && (
        <div className="w-full">
          <CountdownTimer seconds={gameState.timerSeconds} maxSeconds={7} />
        </div>
      )}

      {/* Decision Section Header & Action Matrix */}
      <div className="pt-2">
        <div className="w-full h-px bg-[#1e1e2e] mb-4" />
        <span className="font-inter text-xs uppercase tracking-[0.2em] font-bold text-[#c9a84c] block mb-4">
          {copy.decisionLabel}
        </span>

        {/* Action Buttons Matrix */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 items-stretch justify-start">
          {copy.actions.map((action) => {
            const isTimeoutLocked = gameState.timerActive && gameState.timerSeconds <= 0;

            let btnClass =
              'action-btn w-full px-6 py-3.5 font-inter text-[15px] font-bold rounded transition-all duration-150 cursor-pointer disabled:opacity-30 disabled:pointer-events-none disabled:cursor-not-allowed ';
            let hintClass = 'text-xs text-[#888899] font-inter whitespace-pre-line';

            if (action.variant === 'netflix') {
              btnClass +=
                'bg-[#e50914] hover:brightness-115 active:brightness-95 text-white shadow-lg shadow-[#e50914]/20';
            } else if (action.variant === 'paramount') {
              btnClass +=
                'bg-[#1a3a6b] border border-[#4a90d9]/60 hover:brightness-115 active:brightness-95 text-white shadow-lg shadow-[#1a3a6b]/30';
            } else if (action.variant === 'secondary') {
              btnClass +=
                'bg-transparent border border-[#888899] hover:border-[#f0f0f0] text-[#f0f0f0]';
            } else if (action.variant === 'danger') {
              btnClass +=
                'bg-transparent border border-[#e74c3c] text-[#e74c3c] hover:bg-[#e74c3c] hover:text-white';
            }

            return (
              <div
                key={action.id}
                className="flex-1 min-w-[220px] space-y-2 flex flex-col justify-between"
              >
                <button
                  id={`action-btn-${action.id.toLowerCase()}`}
                  disabled={isTimeoutLocked}
                  onClick={() => {
                    if (gameState.timerActive && gameState.timerSeconds <= 0) return;
                    onSelectAction(action.id);
                  }}
                  className={btnClass}
                >
                  {action.label}
                </button>
                <p className={hintClass}>{action.hint}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Private Info Panel (Bottom-Right, Collapsed by Default, Expandable) */}
      <div className="pt-6 flex justify-end">
        <div className="w-full sm:w-auto min-w-[320px] bg-[#12121a] border border-[#1e1e2e] rounded-xl overflow-hidden shadow-lg">
          <button
            onClick={() => setIntelOpen(!intelOpen)}
            className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left font-inter text-xs text-[#888899] hover:text-[#c9a84c] transition-colors cursor-pointer"
          >
            <span className="font-semibold tracking-wider flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#c9a84c]" />
              {intelOpen ? 'Hide Private Info ▴' : 'View Private Info ▾'}
            </span>
            {intelOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {intelOpen && (
            <div className="px-5 py-4 border-t border-[#1e1e2e] space-y-2.5 text-xs font-inter bg-[#0d0d14]">
              {copy.privateInfo.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center gap-4">
                  <span className="text-[#888899]">{item.label}:</span>
                  <span className="font-bold text-[#f0f0f0] text-right">{item.value}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-[#1e1e2e]/50 text-right">
                <span className="text-[10px] uppercase tracking-widest text-[#c9a84c] font-semibold">
                  {copy.privateInfo.footerNote}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
