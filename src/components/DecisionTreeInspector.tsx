import React, { useState } from 'react';
import { GameState, EndScenarioId } from '../types';
import { END_SCENARIOS } from '../logic/gameEngine';
import { Layers, ChevronRight, Play, Terminal } from 'lucide-react';

interface DecisionTreeInspectorProps {
  currentGameState: GameState;
  onLoadScenarioState: (scenarioId: EndScenarioId) => void;
}

export const DecisionTreeInspector: React.FC<DecisionTreeInspectorProps> = ({
  currentGameState,
  onLoadScenarioState,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const scenarios: EndScenarioId[] = [
    'PARAMOUNT_WINS_R1_EARLY',
    'PARAMOUNT_WINS_R2_NETFLIX_EXIT',
    'NETFLIX_WINS_R2_PARAMOUNT_EXIT',
    'NETFLIX_WINS_R2_TIEBREAK',
    'PARAMOUNT_WINS_R3_NETFLIX_EXIT',
    'NETFLIX_WINS_R3',
    'PARAMOUNT_WINS_R4_REGULATORY',
    'NETFLIX_WINS_R4_CLEAN',
    'NETFLIX_WINS_R4_CAPITAL_FAIL',
    'PARAMOUNT_WINS_R4_STRATEGIC_IRONY',
  ];

  return (
    <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-4 text-xs shadow-xl text-[#f0f0f0]">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 font-semibold text-[#888899] hover:text-[#f0f0f0] transition-colors cursor-pointer"
        >
          <Layers className="w-4 h-4 text-[#c9a84c]" />
          <span className="font-cinzel text-xs tracking-wider">
            Decision Tree Matrix &amp; Scenario Simulator ({scenarios.length} Endpoints)
          </span>
          <ChevronRight
            className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-90' : ''}`}
          />
        </button>

        <div className="flex items-center gap-3 text-[11px] text-[#888899] font-mono">
          <span>Round {currentGameState.currentRound}</span>
          <span>Screen: {currentGameState.currentScreen}</span>
          <span>Bid: ${currentGameState.currentBidPerShare}</span>
        </div>
      </div>

      {isOpen && (
        <div className="mt-4 pt-4 border-t border-[#1e1e2e] space-y-4">
          <p className="text-[#888899] leading-relaxed">
            Every decision path in the takeover simulation leads to a deterministic end scenario.
            You can play through naturally or jump directly to test any scenario endpoint:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {scenarios.map((id) => {
              const data = END_SCENARIOS[id];
              return (
                <div
                  key={id}
                  className="bg-[#0a0a0f] border border-[#1e1e2e] hover:border-[#c9a84c]/50 p-3 rounded-lg flex items-center justify-between gap-2 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#c9a84c] text-[11px] truncate">
                        {id}
                      </span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          data.winner === 'PARAMOUNT'
                            ? 'bg-[#1a3a6b] text-[#4a90d9]'
                            : data.winner === 'NETFLIX'
                            ? 'bg-[#e50914]/40 text-[#ff4d4d]'
                            : 'bg-[#1e1e2e] text-[#888899]'
                        }`}
                      >
                        {data.winner}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#888899] truncate mt-0.5 font-inter">
                      {data.title}
                    </div>
                  </div>

                  <button
                    onClick={() => onLoadScenarioState(id)}
                    className="px-3 py-1.5 bg-[#12121a] hover:bg-[#1e1e2e] border border-[#1e1e2e] hover:border-[#c9a84c] text-[#f0f0f0] rounded text-[11px] font-medium transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3 h-3 text-[#c9a84c]" />
                    <span>Simulate</span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg p-3">
            <div className="flex items-center gap-2 text-[#888899] font-mono text-[11px]">
              <Terminal className="w-3.5 h-3.5 text-[#c9a84c]" />
              <span>Current Simulation Audit Path:</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {currentGameState.path.map((step, i) => (
                <span
                  key={i}
                  className="bg-[#12121a] border border-[#1e1e2e] text-[#f0f0f0] px-2 py-0.5 rounded font-mono text-[10px]"
                >
                  {i + 1}. {step}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
