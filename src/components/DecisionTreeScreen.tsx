import React, { useState } from 'react';
import { ArrowLeft, Clock, ShieldCheck, Scale, AlertTriangle, Play, Sparkles } from 'lucide-react';
import { EndScenarioId } from '../types';

interface DecisionTreeScreenProps {
  onReturnToGame: () => void;
  onJumpToScenario?: (scenarioId: EndScenarioId) => void;
}

export const DecisionTreeScreen: React.FC<DecisionTreeScreenProps> = ({
  onReturnToGame,
  onJumpToScenario,
}) => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'PARAMOUNT' | 'NETFLIX'>('ALL');

  return (
    <div className="min-h-screen w-full bg-[#0a0a0f] text-[#f0f0f0] font-inter p-4 sm:p-8 overflow-x-auto">
      {/* Top Bar Navigation */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1e1e2e] pb-6">
        <button
          onClick={onReturnToGame}
          className="inline-flex items-center gap-2 font-cinzel text-sm font-bold text-[#c9a84c] hover:text-[#e0c068] transition-colors cursor-pointer self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO GAME</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#888899] font-medium mr-1">Filter Outcomes:</span>
          {(['ALL', 'PARAMOUNT', 'NETFLIX'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 text-xs rounded font-cinzel font-semibold transition-colors cursor-pointer ${
                activeFilter === filter
                  ? 'bg-[#c9a84c] text-[#0a0a0f]'
                  : 'bg-[#12121a] border border-[#1e1e2e] text-[#888899] hover:text-[#f0f0f0]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Main Screen Header */}
      <div className="max-w-7xl mx-auto text-center space-y-2 mb-12">
        <h1 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#c9a84c] tracking-wider">
          COMPLETE DECISION TREE
        </h1>
        <p className="font-inter text-xs sm:text-sm text-[#888899]">
          All possible game paths &amp; deterministic auction resolutions
        </p>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-[#1a3a6b] border border-[#4a90d9]"></span>
            <span className="text-[#888899]">Paramount Decision</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-[#e50914]/40 border border-[#ff4d4d]"></span>
            <span className="text-[#888899]">Netflix Decision</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-[#f39c12]/30 border border-[#f39c12]"></span>
            <span className="text-[#888899]">Tiebreaker / Pivot</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#888899]" />
            <span className="text-[#888899]">7s Timer Event</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-[#12121a] border border-[#c9a84c]"></span>
            <span className="text-[#c9a84c] font-semibold">Terminal Outcome</span>
          </div>
        </div>
      </div>

      {/* Visual Flowchart Tree (HTML & CSS Only) */}
      <div className="max-w-7xl mx-auto pb-16 min-w-[900px]">
        {/* ROOT NODE: ROUND 1 START */}
        <div className="flex flex-col items-center">
          <div className="px-6 py-3 rounded-xl bg-[#12121a] border-2 border-[#c9a84c] text-center shadow-lg shadow-[#c9a84c]/10">
            <span className="text-[10px] font-mono text-[#c9a84c] font-bold block uppercase tracking-widest">
              Round 1 — Opening
            </span>
            <span className="font-cinzel text-base font-bold text-[#f0f0f0] block">
              Paramount Opening Bid: $21/share ($50.4B)
            </span>
          </div>

          {/* Line to Netflix R1 Decision */}
          <div className="w-0.5 h-8 bg-[#1e1e2e]" />

          {/* NETFLIX R1 DECISION NODE */}
          <div className="px-5 py-2.5 rounded-lg bg-[#e50914]/20 border border-[#e50914] text-center">
            <span className="text-[10px] font-mono text-[#ff4d4d] font-bold block">
              NETFLIX DECISION (R1)
            </span>
            <span className="text-xs text-[#f0f0f0] font-semibold">
              Counter with $22/share ($52.8B) or Exit?
            </span>
          </div>

          {/* Branch Lines from R1 */}
          <div className="grid grid-cols-2 gap-16 w-full max-w-4xl mt-2 relative">
            {/* Connecting horizontal bracket */}
            <div className="absolute top-0 left-[25%] right-[25%] h-4 border-t-2 border-l-2 border-r-2 border-[#1e1e2e]" />

            {/* LEFT BRANCH: NETFLIX LEAVES -> SCENARIO 1 */}
            <div className="flex flex-col items-center pt-4">
              <span className="text-[11px] font-mono text-[#ff4d4d] bg-[#0a0a0f] px-2 py-0.5 border border-[#1e1e2e] rounded mb-2">
                Netflix Action: LEAVE
              </span>
              <div className="w-0.5 h-6 bg-[#1e1e2e]" />

              {/* TERMINAL 1 */}
              <div
                className={`w-full max-w-[340px] p-4 rounded-xl bg-[#12121a] border-2 border-[#c9a84c] shadow-lg transition-opacity ${
                  activeFilter === 'NETFLIX' ? 'opacity-30' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#1a3a6b] text-[#4a90d9] font-bold">
                    WINNER: PARAMOUNT
                  </span>
                  <span className="font-cinzel text-xs font-bold text-[#c9a84c]">
                    $21.00/share ($50.4B)
                  </span>
                </div>
                <h4 className="font-cinzel font-bold text-sm text-[#f0f0f0]">
                  PARAMOUNT WINS (R1 Early)
                </h4>
                <p className="text-[11px] text-[#888899] mt-1 leading-snug">
                  Netflix walks away immediately. Paramount acquires WBD clean at opening valuation.
                </p>
                {onJumpToScenario && (
                  <button
                    onClick={() => onJumpToScenario('PARAMOUNT_WINS_R1_EARLY')}
                    className="mt-3 w-full py-1.5 bg-[#0a0a0f] hover:bg-[#1a3a6b]/30 border border-[#1e1e2e] hover:border-[#c9a84c] text-[10px] font-mono text-[#c9a84c] rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Play className="w-3 h-3" /> Test Scenario 1
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT BRANCH: NETFLIX COUNTERS $22/SHARE -> ROUND 2 */}
            <div className="flex flex-col items-center pt-4">
              <span className="text-[11px] font-mono text-[#4a90d9] bg-[#0a0a0f] px-2 py-0.5 border border-[#1e1e2e] rounded mb-2">
                Netflix Action: BID $22/share
              </span>
              <div className="w-0.5 h-6 bg-[#1e1e2e]" />

              {/* ROUND 2 HUB */}
              <div className="px-5 py-2.5 rounded-xl bg-[#12121a] border border-[#1e1e2e] text-center w-full max-w-sm">
                <span className="text-[10px] font-mono text-[#c9a84c] font-bold block uppercase">
                  Round 2 — Escalation ($22.00/share)
                </span>
                <span className="text-xs text-[#f0f0f0]">
                  Simultaneous Secret Orders
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ROUND 2 BRANCHING MATRIX */}
        <div className="mt-10 pt-6 border-t border-[#1e1e2e]">
          <div className="text-center mb-6">
            <span className="px-3 py-1 rounded bg-[#1e1e2e] text-[#c9a84c] font-cinzel text-xs font-bold">
              ROUND 2 DECISION COMBINATIONS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* BRANCH 2A: Paramount Bids Higher ($24) / Netflix Leaves */}
            <div className="flex flex-col items-center">
              <div className="p-3 rounded-lg bg-[#1a3a6b]/30 border border-[#4a90d9] text-center w-full mb-3">
                <span className="text-[10px] font-mono text-[#4a90d9] font-bold block">
                  Paramount: BID $24 | Netflix: LEAVE
                </span>
                <span className="text-xs text-[#f0f0f0]">
                  Netflix bows out of bidding war
                </span>
              </div>
              <div className="w-0.5 h-4 bg-[#1e1e2e]" />

              {/* TERMINAL 2 */}
              <div
                className={`w-full p-4 rounded-xl bg-[#12121a] border-2 border-[#c9a84c] shadow-lg transition-opacity ${
                  activeFilter === 'NETFLIX' ? 'opacity-30' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#1a3a6b] text-[#4a90d9] font-bold">
                    WINNER: PARAMOUNT
                  </span>
                  <span className="font-cinzel text-xs font-bold text-[#c9a84c]">
                    $24.00/share ($57.6B)
                  </span>
                </div>
                <h4 className="font-cinzel font-bold text-sm text-[#f0f0f0]">
                  PARAMOUNT WINS (R2 Netflix Exit)
                </h4>
                <p className="text-[11px] text-[#888899] mt-1 leading-snug">
                  Paramount forces win with an aggressive early premium bid.
                </p>
                {onJumpToScenario && (
                  <button
                    onClick={() => onJumpToScenario('PARAMOUNT_WINS_R2_NETFLIX_EXIT')}
                    className="mt-3 w-full py-1.5 bg-[#0a0a0f] hover:bg-[#1a3a6b]/30 border border-[#1e1e2e] hover:border-[#c9a84c] text-[10px] font-mono text-[#c9a84c] rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Play className="w-3 h-3" /> Test Scenario 2
                  </button>
                )}
              </div>
            </div>

            {/* BRANCH 2B: Paramount Leaves / Netflix Bids Higher */}
            <div className="flex flex-col items-center">
              <div className="p-3 rounded-lg bg-[#e50914]/20 border border-[#e50914] text-center w-full mb-3">
                <span className="text-[10px] font-mono text-[#ff4d4d] font-bold block">
                  Netflix: BID HIGHER | Paramount: LEAVE
                </span>
                <span className="text-xs text-[#f0f0f0]">
                  Paramount retreats from escalating debt
                </span>
              </div>
              <div className="w-0.5 h-4 bg-[#1e1e2e]" />

              {/* TERMINAL 3 */}
              <div
                className={`w-full p-4 rounded-xl bg-[#12121a] border-2 border-[#c9a84c] shadow-lg transition-opacity ${
                  activeFilter === 'PARAMOUNT' ? 'opacity-30' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#e50914]/40 text-[#ff4d4d] font-bold">
                    WINNER: NETFLIX
                  </span>
                  <span className="font-cinzel text-xs font-bold text-[#c9a84c]">
                    $22.00/share ($52.8B)
                  </span>
                </div>
                <h4 className="font-cinzel font-bold text-sm text-[#f0f0f0]">
                  NETFLIX WINS (R2 Paramount Exit)
                </h4>
                <p className="text-[11px] text-[#888899] mt-1 leading-snug">
                  Netflix captures WBD after Paramount refuses to meet valuation.
                </p>
                {onJumpToScenario && (
                  <button
                    onClick={() => onJumpToScenario('NETFLIX_WINS_R2_PARAMOUNT_EXIT')}
                    className="mt-3 w-full py-1.5 bg-[#0a0a0f] hover:bg-[#e50914]/20 border border-[#1e1e2e] hover:border-[#c9a84c] text-[10px] font-mono text-[#c9a84c] rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Play className="w-3 h-3" /> Test Scenario 3
                  </button>
                )}
              </div>
            </div>

            {/* BRANCH 2C: Both STAY -> Tiebreaker Event */}
            <div className="flex flex-col items-center">
              <div className="p-3 rounded-lg bg-[#f39c12]/20 border border-[#f39c12] text-center w-full mb-3">
                <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-[#f39c12] font-bold">
                  <Clock className="w-3 h-3" />
                  <span>BOTH STAY ($22) — 7s TIEBREAKER</span>
                </div>
                <span className="text-xs text-[#f0f0f0]">
                  WBD Board prefers Netflix in a tie
                </span>
              </div>
              <div className="w-0.5 h-4 bg-[#1e1e2e]" />

              {/* TERMINAL 4 */}
              <div
                className={`w-full p-4 rounded-xl bg-[#12121a] border-2 border-[#c9a84c] shadow-lg transition-opacity ${
                  activeFilter === 'PARAMOUNT' ? 'opacity-30' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#e50914]/40 text-[#ff4d4d] font-bold">
                    WINNER: NETFLIX
                  </span>
                  <span className="font-cinzel text-xs font-bold text-[#c9a84c]">
                    $22.00/share ($52.8B)
                  </span>
                </div>
                <h4 className="font-cinzel font-bold text-sm text-[#f0f0f0]">
                  NETFLIX WINS (R2 Tiebreak)
                </h4>
                <p className="text-[11px] text-[#888899] mt-1 leading-snug">
                  Paramount fails to break tie within 7 seconds; board elects Netflix.
                </p>
                {onJumpToScenario && (
                  <button
                    onClick={() => onJumpToScenario('NETFLIX_WINS_R2_TIEBREAK')}
                    className="mt-3 w-full py-1.5 bg-[#0a0a0f] hover:bg-[#e50914]/20 border border-[#1e1e2e] hover:border-[#c9a84c] text-[10px] font-mono text-[#c9a84c] rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Play className="w-3 h-3" /> Test Scenario 4
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ROUND 3 & ROUND 4 ADVANCED AUCTION BRANCHES */}
        <div className="mt-12 pt-8 border-t border-[#1e1e2e]">
          <div className="text-center mb-6">
            <span className="px-3 py-1 rounded bg-[#1e1e2e] text-[#c9a84c] font-cinzel text-xs font-bold">
              ROUNDS 3 &amp; 4 ADVANCED CEILING PATHWAYS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* TERMINAL 5 */}
            <div
              className={`p-4 rounded-xl bg-[#12121a] border-2 border-[#c9a84c] shadow-lg transition-opacity ${
                activeFilter === 'NETFLIX' ? 'opacity-30' : 'opacity-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#1a3a6b] text-[#4a90d9] font-bold">
                  WINNER: PARAMOUNT
                </span>
                <span className="font-cinzel text-xs font-bold text-[#c9a84c]">
                  $29.00/share ($69.6B)
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#888899] mb-1">
                PATH: R3 Escalation → Netflix Exits
              </div>
              <h4 className="font-cinzel font-bold text-sm text-[#f0f0f0]">
                PARAMOUNT WINS (R3 Netflix Exit)
              </h4>
              <p className="text-[11px] text-[#888899] mt-1 leading-snug">
                Paramount raises aggressively beyond Netflix&apos;s valuation limit.
              </p>
              {onJumpToScenario && (
                <button
                  onClick={() => onJumpToScenario('PARAMOUNT_WINS_R3_NETFLIX_EXIT')}
                  className="mt-3 w-full py-1.5 bg-[#0a0a0f] hover:bg-[#1a3a6b]/30 border border-[#1e1e2e] hover:border-[#c9a84c] text-[10px] font-mono text-[#c9a84c] rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3" /> Test Scenario 5
                </button>
              )}
            </div>

            {/* TERMINAL 6 */}
            <div
              className={`p-4 rounded-xl bg-[#12121a] border-2 border-[#c9a84c] shadow-lg transition-opacity ${
                activeFilter === 'PARAMOUNT' ? 'opacity-30' : 'opacity-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#e50914]/40 text-[#ff4d4d] font-bold">
                  WINNER: NETFLIX
                </span>
                <span className="font-cinzel text-xs font-bold text-[#c9a84c]">
                  $26.50 – $30.00/share
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#888899] mb-1 flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#ff4d4d]" />
                <span>PATH: R3 Netflix Bids Higher → Paramount 7s Timeout</span>
              </div>
              <h4 className="font-cinzel font-bold text-sm text-[#f0f0f0]">
                NETFLIX WINS (R3 Paramount Exit)
              </h4>
              <p className="text-[11px] text-[#888899] mt-1 leading-snug">
                Paramount falters on the 7-second clock or backs down under heavy pressure.
              </p>
              {onJumpToScenario && (
                <button
                  onClick={() => onJumpToScenario('NETFLIX_WINS_R3')}
                  className="mt-3 w-full py-1.5 bg-[#0a0a0f] hover:bg-[#e50914]/20 border border-[#1e1e2e] hover:border-[#c9a84c] text-[10px] font-mono text-[#c9a84c] rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3" /> Test Scenario 6
                </button>
              )}
            </div>

            {/* TERMINAL 7 */}
            <div
              className={`p-4 rounded-xl bg-[#12121a] border-2 border-[#c9a84c] shadow-lg transition-opacity ${
                activeFilter === 'NETFLIX' ? 'opacity-30' : 'opacity-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#1a3a6b] text-[#4a90d9] font-bold flex items-center gap-1">
                  <Scale className="w-3 h-3" /> PARAMOUNT (SCRUTINY)
                </span>
                <span className="font-cinzel text-xs font-bold text-[#c9a84c]">
                  $31.00/share ($74.4B)
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#888899] mb-1">
                PATH: R4 Antitrust &amp; Regulatory Review
              </div>
              <h4 className="font-cinzel font-bold text-sm text-[#f0f0f0]">
                PARAMOUNT WINS (Regulatory Scrutiny)
              </h4>
              <p className="text-[11px] text-[#888899] mt-1 leading-snug">
                Paramount secures deal but triggers intense DOJ &amp; FTC antitrust review.
              </p>
              {onJumpToScenario && (
                <button
                  onClick={() => onJumpToScenario('PARAMOUNT_WINS_R4_REGULATORY')}
                  className="mt-3 w-full py-1.5 bg-[#0a0a0f] hover:bg-[#1a3a6b]/30 border border-[#1e1e2e] hover:border-[#c9a84c] text-[10px] font-mono text-[#c9a84c] rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3" /> Test Scenario 7
                </button>
              )}
            </div>

            {/* TERMINAL 8 */}
            <div
              className={`p-4 rounded-xl bg-[#12121a] border-2 border-[#c9a84c] shadow-lg transition-opacity ${
                activeFilter === 'PARAMOUNT' ? 'opacity-30' : 'opacity-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#e50914]/40 text-[#ff4d4d] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> NETFLIX (CLEAN)
                </span>
                <span className="font-cinzel text-xs font-bold text-[#c9a84c]">
                  $30.00 – $32.50/share
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#888899] mb-1">
                PATH: R4 Strategic Ceiling Win
              </div>
              <h4 className="font-cinzel font-bold text-sm text-[#f0f0f0]">
                NETFLIX WINS (Clean Acquisition)
              </h4>
              <p className="text-[11px] text-[#888899] mt-1 leading-snug">
                Netflix reaches top bidding threshold without triggering regulatory vetoes.
              </p>
              {onJumpToScenario && (
                <button
                  onClick={() => onJumpToScenario('NETFLIX_WINS_R4_CLEAN')}
                  className="mt-3 w-full py-1.5 bg-[#0a0a0f] hover:bg-[#e50914]/20 border border-[#1e1e2e] hover:border-[#c9a84c] text-[10px] font-mono text-[#c9a84c] rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3" /> Test Scenario 8
                </button>
              )}
            </div>

            {/* TERMINAL 9 */}
            <div
              className={`p-4 rounded-xl bg-[#12121a] border-2 border-[#c9a84c] shadow-lg transition-opacity ${
                activeFilter === 'PARAMOUNT' ? 'opacity-30' : 'opacity-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#e74c3c]/30 text-[#e74c3c] font-bold flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> CAPITAL OVEREXTENSION
                </span>
                <span className="font-cinzel text-xs font-bold text-[#c9a84c]">
                  $33.00/share ($79.2B)
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#888899] mb-1">
                PATH: R4 Max Ceiling Irony / Capital Breach
              </div>
              <h4 className="font-cinzel font-bold text-sm text-[#f0f0f0]">
                CEILING BREACH RESOLUTION
              </h4>
              <p className="text-[11px] text-[#888899] mt-1 leading-snug">
                Acquisition completes at peak debt burden; buyer inherits structural linear liabilities.
              </p>
              {onJumpToScenario && (
                <button
                  onClick={() => onJumpToScenario('NETFLIX_WINS_R4_CAPITAL_FAIL')}
                  className="mt-3 w-full py-1.5 bg-[#0a0a0f] hover:bg-[#e74c3c]/20 border border-[#1e1e2e] hover:border-[#c9a84c] text-[10px] font-mono text-[#c9a84c] rounded flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3" /> Test Scenario 9
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
