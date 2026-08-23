import React from 'react';
import { PlayerId } from '../types';
import { Lock, Eye } from 'lucide-react';

interface HandoffScreenProps {
  targetPlayer: PlayerId;
  round: number;
  onConfirmPlayer: () => void;
}

export const HandoffScreen: React.FC<HandoffScreenProps> = ({
  targetPlayer,
  onConfirmPlayer,
}) => {
  const isParamount = targetPlayer === 'PARAMOUNT';
  const playerDisplayName = isParamount ? 'PARAMOUNT' : 'NETFLIX';
  const properName = isParamount ? 'Paramount' : 'Netflix';
  const otherPlayerName = isParamount ? 'Netflix' : 'Paramount';

  const playerTextColor = isParamount ? 'text-[#4a90d9]' : 'text-[#ff4d4d]';
  const playerBorderColor = isParamount ? 'border-[#4a90d9]' : 'border-[#e50914]';
  const playerBtnHover = isParamount ? 'hover:bg-[#1a3a6b]/30' : 'hover:bg-[#e50914]/20';
  const playerBtnText = isParamount ? 'text-[#4a90d9]' : 'text-[#ff4d4d]';

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-12 bg-[#0a0a0f] text-[#f0f0f0]">
      <div className="w-full max-w-[560px] mx-auto text-center space-y-8 screen-fade-in bg-[#12121a] border border-[#1e1e2e] rounded-2xl p-8 sm:p-12 shadow-2xl">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#1e1e2e] text-[#888899] mb-2">
          <Lock className="w-6 h-6" />
        </div>

        <div className="space-y-3">
          <span className="font-inter text-xs sm:text-[14px] text-[#888899] uppercase tracking-[0.2em] font-semibold block">
            PASS THE DEVICE TO
          </span>
          <h2 className={`font-cinzel text-4xl sm:text-[52px] font-extrabold ${playerTextColor} tracking-wider leading-tight`}>
            {playerDisplayName}
          </h2>
        </div>

        <div className="w-24 h-px bg-[#1e1e2e] mx-auto my-4" />

        <p className="font-inter text-xs sm:text-sm text-[#888899]">
          Do not show this screen to {otherPlayerName}.
        </p>

        <div className="pt-4">
          <button
            id="confirm-player-ready-btn"
            onClick={onConfirmPlayer}
            className={`w-full sm:w-auto px-8 py-4 bg-transparent border-2 ${playerBorderColor} ${playerBtnText} ${playerBtnHover} active:scale-95 rounded font-inter text-[15px] font-semibold tracking-wide transition-all duration-150 cursor-pointer inline-flex items-center justify-center gap-2.5 shadow-lg`}
          >
            <Eye className="w-4 h-4" />
            <span>I am {properName}. I&apos;m ready.</span>
          </button>
        </div>
      </div>
    </div>
  );
};
