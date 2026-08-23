import React from 'react';
import { GameState } from '../types';
import { CompanyLogo } from './CompanyLogo';

interface TugOfWarHeaderProps {
  gameState: GameState;
}

const ROUND_NAMES: Record<number, string> = {
  1: 'THE OPENING MOVE',
  2: 'FIRST ESCALATION',
  3: 'HIGH-PRESSURE BIDDING',
  4: 'CEILING & FINAL SHOWDOWN',
};

export const TugOfWarHeader: React.FC<TugOfWarHeaderProps> = ({ gameState }) => {
  // Determine puck percentage
  let puckPercent = 50;
  if (gameState.bidHolder === 'PARAMOUNT') {
    puckPercent = 25;
  } else if (gameState.bidHolder === 'NETFLIX') {
    puckPercent = 75;
  }

  const isParamountBidHolder = gameState.bidHolder === 'PARAMOUNT';
  const isNetflixBidHolder = gameState.bidHolder === 'NETFLIX';

  const roundName = ROUND_NAMES[gameState.currentRound] || 'TAKEOVER BATTLE';

  return (
    <header className="w-full bg-[#12121a] border-b border-[#1e1e2e] py-4 px-3 sm:px-6 shadow-xl sticky top-0 z-40">
      <div className="max-w-4xl mx-auto">
        {/* Logos & Alignment Row */}
        <div className="grid grid-cols-3 items-end gap-2 sm:gap-4 mb-3">
          {/* Paramount Side (Left) */}
          <div className="flex flex-col items-center">
            <div className="h-12 sm:h-[72px] flex items-center justify-center">
              <CompanyLogo company="PARAMOUNT" height={72} className="h-12 sm:h-[72px]" />
            </div>
          </div>

          {/* WBD Center */}
          <div className="flex flex-col items-center">
            <div className="h-12 sm:h-[72px] flex items-center justify-center">
              <CompanyLogo company="WBD" height={72} className="h-12 sm:h-[72px]" />
            </div>
          </div>

          {/* Netflix Side (Right) */}
          <div className="flex flex-col items-center">
            <div className="h-12 sm:h-[72px] flex items-center justify-center">
              <CompanyLogo company="NETFLIX" height={72} className="h-12 sm:h-[72px]" />
            </div>
          </div>
        </div>

        {/* The Tug-of-War Rope Container */}
        <div className="relative w-full h-4 sm:h-5 my-2 flex items-center">
          {/* The Rope Bar with Dual Color Split based on Puck position */}
          <div className="w-full h-2 rounded-full overflow-hidden relative bg-[#1e1e2e] shadow-inner flex">
            {/* Left side rope: Paramount Blue */}
            <div
              className="h-full bg-[#1a3a6b] transition-all duration-700 ease-out"
              style={{ width: `${puckPercent}%` }}
            />
            {/* Right side rope: Netflix Red */}
            <div
              className="h-full bg-[#e50914] transition-all duration-700 ease-out flex-1"
            />
          </div>

          {/* Gold Puck */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#c9a84c] border-2 border-[#0a0a0f] shadow-lg shadow-[#c9a84c]/50 transition-all duration-700 ease-out z-10 flex items-center justify-center"
            style={{ left: `${puckPercent}%` }}
            title={`Bid currently held by ${gameState.bidHolder || 'Neutral'}`}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#0a0a0f]" />
          </div>
        </div>

        {/* Labels below the rope */}
        <div className="grid grid-cols-3 items-start gap-2 text-center pt-1">
          {/* Under Paramount */}
          <div className="flex flex-col items-center">
            {isParamountBidHolder ? (
              <span className="text-sm sm:text-base font-bold font-inter text-[#4a90d9] tracking-tight">
                ${gameState.currentBidPerShare % 1 === 0 ? gameState.currentBidPerShare : gameState.currentBidPerShare.toFixed(2)}/share
              </span>
            ) : (
              <span className="text-sm sm:text-base font-bold font-inter text-[#888899]">
                —
              </span>
            )}
            <span className="text-[10px] text-[#888899] uppercase tracking-wider hidden sm:block">
              {isParamountBidHolder ? 'Holding Bid' : 'Paramount'}
            </span>
          </div>

          {/* Under WBD */}
          <div className="flex flex-col items-center">
            <span className="font-cinzel text-xs sm:text-sm font-bold text-[#c9a84c] tracking-wider leading-tight">
              ROUND {gameState.currentRound}
            </span>
            <span className="text-[10px] sm:text-[11px] font-inter text-[#888899] tracking-tight uppercase truncate max-w-full">
              {roundName}
            </span>
          </div>

          {/* Under Netflix */}
          <div className="flex flex-col items-center">
            {isNetflixBidHolder ? (
              <span className="text-sm sm:text-base font-bold font-inter text-[#ff4d4d] tracking-tight">
                ${gameState.currentBidPerShare % 1 === 0 ? gameState.currentBidPerShare : gameState.currentBidPerShare.toFixed(2)}/share
              </span>
            ) : (
              <span className="text-sm sm:text-base font-bold font-inter text-[#888899]">
                —
              </span>
            )}
            <span className="text-[10px] text-[#888899] uppercase tracking-wider hidden sm:block">
              {isNetflixBidHolder ? 'Holding Bid' : 'Netflix'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
