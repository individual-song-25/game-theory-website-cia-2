import React from 'react';
import { X, Award } from 'lucide-react';

interface DecisionLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  path: string[];
  endScenarioTitle?: string;
  finalPriceLabel?: string;
  totalRounds?: number;
}

// Map each path key to its human-readable description
export const mapPathToText = (key: string): { roundBadge: string; playerColor: string; text: string } => {
  const round = key.startsWith('R1')
    ? 'R1'
    : key.startsWith('R2')
    ? 'R2'
    : key.startsWith('R3')
    ? 'R3'
    : key.startsWith('R4')
    ? 'R4'
    : 'R';

  const isParamount = key.includes('PARAMOUNT');
  const isNetflix = key.includes('NETFLIX');
  const isTiebreak = key.includes('TIEBREAK');

  let playerColor = '#c9a84c';
  if (isTiebreak) {
    playerColor = '#c9a84c';
  } else if (isParamount) {
    playerColor = '#4a90d9';
  } else if (isNetflix) {
    playerColor = '#ff4d4d';
  }

  const mapping: Record<string, string> = {
    R1_PARAMOUNT_OPEN: 'Paramount opened bidding at $19/share ($45.6B)',
    R1_NETFLIX_BID: 'Netflix countered with $22/share ($52.8B)',
    R1_NETFLIX_WITHDRAW: 'Netflix withdrew from the auction',
    R2_NETFLIX_BID_HIGHER: 'Netflix escalated to $28/share ($67.2B)',
    R2_NETFLIX_STAY: 'Netflix held their bid at $22/share ($52.8B)',
    R2_NETFLIX_LEAVE: 'Netflix withdrew from the auction',
    R2_PARAMOUNT_BID_26_50: 'Paramount raised bid to $26.50/share ($63.6B)',
    R2_PARAMOUNT_BID_29: 'Paramount raised bid to $29/share ($69.6B)',
    R2_PARAMOUNT_STAY: 'Paramount held their position',
    R2_PARAMOUNT_LEAVE: 'Paramount withdrew from the auction',
    R2_TIEBREAK_TRIGGERED: 'WBD Tiebreaker triggered — 7-second countdown',
    R2_TIEBREAK_PARAMOUNT_TIMEOUT: 'Paramount timed out on tiebreaker',
    R2_TIEBREAK_PARAMOUNT_BID: 'Paramount broke tie with $26.50/share ($63.6B)',
    R3_NETFLIX_BID_30: 'Netflix raised bid to $30/share ($72.0B)',
    R3_NETFLIX_BID_31: 'Netflix raised bid to $31/share ($74.4B)',
    R3_NETFLIX_STAY: 'Netflix held their position',
    R3_NETFLIX_LEAVE: 'Netflix withdrew under pressure',
    R3_PARAMOUNT_BID_31: 'Paramount raised bid to $31/share ($74.4B)',
    R3_PARAMOUNT_BID_32: 'Paramount raised bid to $32/share ($76.8B)',
    R3_PARAMOUNT_LEAVE: 'Paramount withdrew under pressure',
    R3_PARAMOUNT_TIMEOUT: 'Paramount timed out on 7-second clock',
    R4_NETFLIX_BID_32_50: 'Netflix placed final bid of $32.50/share ($78.0B)',
    R4_NETFLIX_LEAVE: 'Netflix withdrew at the ceiling',
    R4_PARAMOUNT_BID_33: 'Paramount bid theoretical ceiling of $33/share ($79.2B)',
    R4_PARAMOUNT_LEAVE: "Paramount conceded to Netflix's final bid",
  };

  const text = mapping[key] || key.replace(/_/g, ' ');
  return { roundBadge: round, playerColor, text };
};

export const DecisionLogModal: React.FC<DecisionLogModalProps> = ({
  isOpen,
  onClose,
  path,
  endScenarioTitle,
  finalPriceLabel,
  totalRounds,
}) => {
  if (!isOpen) return null;

  // Always ensure opening is listed if not present
  const fullPath = path.includes('R1_PARAMOUNT_OPEN')
    ? path
    : ['R1_PARAMOUNT_OPEN', ...path];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0a0f]/92 backdrop-blur-md screen-fade-in">
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-[8px] w-full max-w-[580px] max-h-[80vh] flex flex-col shadow-2xl overflow-y-auto text-[#f0f0f0] p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#1e1e2e] pb-4 mb-6">
          <div className="space-y-1">
            <h3 className="font-cinzel text-[22px] font-bold text-[#c9a84c] tracking-wider leading-tight">
              DECISION LOG
            </h3>
            <p className="font-inter text-[13px] text-[#888899]">
              Complete record of this acquisition
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-[#888899] hover:text-[#f0f0f0] transition-colors cursor-pointer text-lg leading-none"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Timeline */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4">
          <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-[#1e1e2e]">
            {fullPath.map((item, idx) => {
              const { roundBadge, playerColor, text } = mapPathToText(item);
              const nextItem = fullPath[idx + 1];
              const isDifferentRound =
                nextItem && mapPathToText(nextItem).roundBadge !== roundBadge;

              return (
                <div key={`${item}-${idx}`} className="relative space-y-3">
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-[23px] top-1.5 w-3.5 h-3.5 rounded-full ring-4 ring-[#12121a]"
                    style={{ backgroundColor: playerColor }}
                  />

                  {/* Entry */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: `${playerColor}22`,
                          color: playerColor,
                          border: `1px solid ${playerColor}55`,
                        }}
                      >
                        {roundBadge}
                      </span>
                    </div>
                    <p className="font-inter text-sm font-medium text-[#f0f0f0] leading-snug">
                      {text}
                    </p>
                  </div>

                  {/* Subtle separator between rounds */}
                  {isDifferentRound && (
                    <div className="w-full h-px bg-[#1e1e2e]/80 my-2" />
                  )}
                </div>
              );
            })}

            {/* Final Outcome Entry */}
            {endScenarioTitle && (
              <div className="relative pt-2 space-y-2">
                <div className="absolute -left-[23px] top-3.5 w-3.5 h-3.5 rounded-full bg-[#c9a84c] ring-4 ring-[#12121a]" />
                <div className="bg-[#c9a84c]/10 border border-[#c9a84c]/40 rounded-lg p-3 space-y-1">
                  <span className="font-inter text-[11px] uppercase tracking-widest text-[#c9a84c] font-bold block flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" /> Outcome
                  </span>
                  <p className="font-cinzel text-sm font-bold text-[#c9a84c] leading-snug">
                    {endScenarioTitle}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-[#1e1e2e] flex flex-col sm:flex-row sm:items-center sm:justify-between text-[13px] text-[#888899] gap-2">
          <span>Total rounds played: {totalRounds ?? 1}</span>
          {finalPriceLabel && <span>Final price: {finalPriceLabel}</span>}
        </div>
      </div>
    </div>
  );
};
