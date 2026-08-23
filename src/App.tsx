import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameState, EndScenarioId, PlayerId } from './types';
import {
  INITIAL_GAME_STATE,
  calculateTotalBid,
  resolveNextBidValue,
  createEndState,
} from './logic/gameEngine';
import { TugOfWarHeader } from './components/TugOfWarHeader';
import { LandingScreen } from './components/LandingScreen';
import { PublicScreen } from './components/PublicScreen';
import { HandoffScreen } from './components/HandoffScreen';
import { PrivateScreen } from './components/PrivateScreen';
import { OutcomeScreen } from './components/OutcomeScreen';
import { DecisionTreeInspector } from './components/DecisionTreeInspector';
import { DeveloperPasswordModal } from './components/DeveloperPasswordModal';
import { DecisionTreeScreen } from './components/DecisionTreeScreen';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => ({
    ...INITIAL_GAME_STATE,
  }));

  const [screenFlash, setScreenFlash] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [devModalOpen, setDevModalOpen] = useState(false);
  const [prevScreenBeforeDevTree, setPrevScreenBeforeDevTree] = useState<GameState['currentScreen']>('LANDING');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Clear timer helper & re-enable buttons
  const cancelTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    // Re-enable action buttons in case they were mid-disable
    if (typeof document !== 'undefined') {
      document.querySelectorAll('.action-btn').forEach((el) => {
        const btn = el as HTMLButtonElement;
        btn.disabled = false;
        btn.style.pointerEvents = '';
        btn.style.opacity = '';
      });
    }
  }, []);

  // Page Refresh & Accidental Navigation Protection
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!gameState.gameOver && gameState.currentRound > 1) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [gameState.gameOver, gameState.currentRound]);

  // Sanity check: detect invalid game state and recover safely
  useEffect(() => {
    if (
      gameState.currentRound < 1 ||
      gameState.currentRound > 4 ||
      (gameState.endScenario && !gameState.gameOver)
    ) {
      console.error('WBD: Invalid game state detected. Resetting.');
      cancelTimer();
      setGameState({
        ...INITIAL_GAME_STATE,
        currentScreen: 'LANDING',
      });
    }
  }, [gameState.currentRound, gameState.endScenario, gameState.gameOver, cancelTimer]);

  // Trigger timeout flash and end state (Error Case 2 guard: if game is over, return early)
  const triggerTimeoutResolution = useCallback(() => {
    // IMMEDIATELY disable all action buttons
    if (typeof document !== 'undefined') {
      document.querySelectorAll('.action-btn').forEach((el) => {
        const btn = el as HTMLButtonElement;
        btn.disabled = true;
        btn.style.pointerEvents = 'none';
        btn.style.opacity = '0.3';
      });
      // Flash red screen
      document.body.style.backgroundColor = '#ff000022';
    }
    setScreenFlash(true);

    setTimeout(() => {
      if (typeof document !== 'undefined') {
        document.body.style.backgroundColor = '';
      }
      setScreenFlash(false);

      setGameState((prev) => {
        if (prev.gameOver) {
          cancelTimer();
          return prev;
        }

        // Timeout in Round 2 Tie-breaker
        if (prev.currentRound === 2 && prev.tieBreakTriggered) {
          return createEndState(
            'NETFLIX_WINS_R2_TIEBREAK',
            22,
            { ...prev, round2ParamountDecision: 'LEAVE', tieBreakTriggered: false, timerActive: false },
            'R2_TIEBREAK_PARAMOUNT_TIMEOUT'
          );
        }

        // Timeout in Round 3 Paramount response
        if (prev.currentRound === 3 && prev.currentPlayer === 'PARAMOUNT') {
          return createEndState(
            'NETFLIX_WINS_R3',
            prev.currentBidPerShare,
            { ...prev, round3ParamountDecision: 'LEAVE', timerActive: false },
            'R3_PARAMOUNT_TIMEOUT'
          );
        }

        return { ...prev, timerActive: false };
      });
    }, 200);
  }, [cancelTimer]);

  // Timer countdown manager (Error Case 6 guard: only run timer for valid player on private screen)
  useEffect(() => {
    if (gameState.timerActive && gameState.currentScreen === 'PRIVATE' && !gameState.gameOver) {
      // Guard against wrong player having timer active
      if (gameState.currentPlayer !== 'PARAMOUNT') {
        console.warn('WBD: Timer started for wrong player. Cancelled.');
        cancelTimer();
        setGameState((prev) => ({ ...prev, timerActive: false }));
        return;
      }

      // Ensure buttons are enabled when timer is running initially
      if (typeof document !== 'undefined') {
        document.querySelectorAll('.action-btn').forEach((el) => {
          const btn = el as HTMLButtonElement;
          btn.disabled = false;
          btn.style.pointerEvents = '';
          btn.style.opacity = '';
        });
      }

      cancelTimer();
      timerRef.current = setInterval(() => {
        setGameState((prev) => {
          if (!prev.timerActive || prev.currentScreen !== 'PRIVATE' || prev.gameOver) {
            cancelTimer();
            return prev;
          }
          if (prev.timerSeconds <= 1) {
            cancelTimer();
            triggerTimeoutResolution();
            return { ...prev, timerSeconds: 0, timerActive: false };
          }
          return { ...prev, timerSeconds: prev.timerSeconds - 1 };
        });
      }, 1000);
    } else {
      cancelTimer();
    }

    return () => {
      cancelTimer();
    };
  }, [
    gameState.timerActive,
    gameState.currentScreen,
    gameState.currentPlayer,
    gameState.gameOver,
    cancelTimer,
    triggerTimeoutResolution,
  ]);

  // Start from Landing Screen
  const handleBeginGame = () => {
    cancelTimer();
    setGameState({
      ...INITIAL_GAME_STATE,
      currentScreen: 'PUBLIC',
      currentPlayer: 'NETFLIX',
    });
  };

  // Transition from Public to Handoff
  const handleProceedToHandoff = () => {
    cancelTimer();
    setGameState((prev) => ({
      ...prev,
      currentScreen: 'HANDOFF',
    }));
  };

  // Transition from Handoff to Private screen
  const handleConfirmPlayer = () => {
    cancelTimer();
    setGameState((prev) => {
      const isR2Tiebreak =
        prev.currentRound === 2 && prev.tieBreakTriggered && prev.currentPlayer === 'PARAMOUNT';
      const isR3ParamountResponse =
        prev.currentRound === 3 && prev.currentPlayer === 'PARAMOUNT';

      const shouldStartTimer = isR2Tiebreak || isR3ParamountResponse;

      return {
        ...prev,
        currentScreen: 'PRIVATE',
        timerActive: shouldStartTimer,
        timerSeconds: 7,
      };
    });
  };

  // Handle player decisions on Private Screen
  const handleSelectAction = (action: string) => {
    // Error Case 3 guard: button clicks after game ends or after timer reached 0 are ignored
    if (gameState.gameOver) {
      return;
    }
    if (gameState.timerActive && gameState.timerSeconds <= 0) {
      return; // too late
    }

    cancelTimer();

    setGameState((prev) => {
      const round = prev.currentRound;
      const player = prev.currentPlayer;

      // ─── ROUND 1 ──────────────────────────────────────────
      if (round === 1) {
        if (action === 'BID') {
          // Netflix counters at $22/share ($52.8B)
          const newBidPerShare = 22;
          const newBidTotal = calculateTotalBid(newBidPerShare);
          return {
            ...prev,
            currentRound: 2,
            currentScreen: 'PUBLIC',
            currentPlayer: 'NETFLIX',
            currentBidPerShare: newBidPerShare,
            currentBidTotal: newBidTotal,
            bidHolder: 'NETFLIX',
            path: [...prev.path, 'R1_NETFLIX_BID'],
          };
        } else if (action === 'WITHDRAW') {
          // Netflix withdraws -> Paramount wins at opening $19/share
          return createEndState(
            'PARAMOUNT_WINS_R1_EARLY',
            19,
            prev,
            'R1_NETFLIX_WITHDRAW'
          );
        }
      }

      // ─── ROUND 2 ──────────────────────────────────────────
      if (round === 2) {
        // Step 1: Netflix decides first
        if (player === 'NETFLIX') {
          if (action === 'BID_HIGHER') {
            const newBidPerShare = 28;
            const newBidTotal = calculateTotalBid(newBidPerShare);
            return {
              ...prev,
              currentBidPerShare: newBidPerShare,
              currentBidTotal: newBidTotal,
              bidHolder: 'NETFLIX',
              round2NetflixDecision: 'BID_HIGHER',
              currentPlayer: 'PARAMOUNT',
              currentScreen: 'HANDOFF',
              path: [...prev.path, 'R2_NETFLIX_BID_HIGHER'],
            };
          } else if (action === 'STAY') {
            return {
              ...prev,
              round2NetflixDecision: 'STAY',
              currentPlayer: 'PARAMOUNT',
              currentScreen: 'HANDOFF',
              path: [...prev.path, 'R2_NETFLIX_STAY'],
            };
          } else if (action === 'LEAVE') {
            return createEndState(
              'PARAMOUNT_WINS_R2_NETFLIX_EXIT',
              22,
              { ...prev, round2NetflixDecision: 'LEAVE' },
              'R2_NETFLIX_LEAVE'
            );
          }
        }

        // Step 2: Paramount responds
        if (player === 'PARAMOUNT') {
          // If Tie-breaker was triggered
          if (prev.tieBreakTriggered) {
            if (action === 'BID_HIGHER') {
              const newBidPerShare = 26.5;
              const newBidTotal = calculateTotalBid(newBidPerShare);
              return {
                ...prev,
                currentBidPerShare: newBidPerShare,
                currentBidTotal: newBidTotal,
                bidHolder: 'PARAMOUNT',
                round2ParamountDecision: 'BID_HIGHER',
                tieBreakTriggered: false,
                timerActive: false,
                currentRound: 3,
                currentPlayer: 'NETFLIX',
                currentScreen: 'PUBLIC',
                path: [...prev.path, 'R2_TIEBREAK_PARAMOUNT_BID'],
              };
            } else {
              return createEndState(
                'NETFLIX_WINS_R2_TIEBREAK',
                22,
                { ...prev, round2ParamountDecision: 'LEAVE', tieBreakTriggered: false },
                'R2_TIEBREAK_PARAMOUNT_TIMEOUT'
              );
            }
          }

          // Path A (Netflix bid higher at $28)
          if (prev.round2NetflixDecision === 'BID_HIGHER') {
            if (action === 'BID_HIGHER') {
              const newBidPerShare = 29;
              const newBidTotal = calculateTotalBid(newBidPerShare);
              return {
                ...prev,
                currentBidPerShare: newBidPerShare,
                currentBidTotal: newBidTotal,
                bidHolder: 'PARAMOUNT',
                round2ParamountDecision: 'BID_HIGHER',
                currentRound: 3,
                currentPlayer: 'NETFLIX',
                currentScreen: 'PUBLIC',
                path: [...prev.path, 'R2_PARAMOUNT_BID_29'],
              };
            } else if (action === 'STAY') {
              return {
                ...prev,
                round2ParamountDecision: 'STAY',
                currentRound: 3,
                currentPlayer: 'NETFLIX',
                currentScreen: 'PUBLIC',
                path: [...prev.path, 'R2_PARAMOUNT_STAY'],
              };
            } else if (action === 'LEAVE') {
              return createEndState(
                'NETFLIX_WINS_R2_PARAMOUNT_EXIT',
                28,
                { ...prev, round2ParamountDecision: 'LEAVE' },
                'R2_PARAMOUNT_LEAVE'
              );
            }
          }

          // Path B (Netflix stayed at $22)
          if (prev.round2NetflixDecision === 'STAY') {
            if (action === 'BID_HIGHER') {
              const newBidPerShare = 26.5;
              const newBidTotal = calculateTotalBid(newBidPerShare);
              return {
                ...prev,
                currentBidPerShare: newBidPerShare,
                currentBidTotal: newBidTotal,
                bidHolder: 'PARAMOUNT',
                round2ParamountDecision: 'BID_HIGHER',
                currentRound: 3,
                currentPlayer: 'NETFLIX',
                currentScreen: 'PUBLIC',
                path: [...prev.path, 'R2_PARAMOUNT_BID_26_50'],
              };
            } else if (action === 'STAY') {
              // Both stayed at $22 -> Activate 7-second Tiebreaker on Paramount's screen!
              return {
                ...prev,
                tieBreakTriggered: true,
                timerActive: true,
                timerSeconds: 7,
                path: [...prev.path, 'R2_TIEBREAK_TRIGGERED'],
              };
            } else if (action === 'LEAVE') {
              return createEndState(
                'NETFLIX_WINS_R2_PARAMOUNT_EXIT',
                22,
                { ...prev, round2ParamountDecision: 'LEAVE' },
                'R2_PARAMOUNT_LEAVE'
              );
            }
          }
        }
      }

      // ─── ROUND 3 ──────────────────────────────────────────
      if (round === 3) {
        // Step 1: Netflix decides first
        if (player === 'NETFLIX') {
          if (action === 'BID_HIGHER') {
            const nextVal = resolveNextBidValue(3, 'NETFLIX', prev.currentBidPerShare);
            const totalVal = calculateTotalBid(nextVal);
            const logKey = nextVal >= 31 ? 'R3_NETFLIX_BID_31' : 'R3_NETFLIX_BID_30';
            return {
              ...prev,
              currentBidPerShare: nextVal,
              currentBidTotal: totalVal,
              bidHolder: 'NETFLIX',
              round3NetflixDecision: 'BID_HIGHER',
              currentPlayer: 'PARAMOUNT',
              currentScreen: 'HANDOFF',
              path: [...prev.path, logKey],
            };
          } else if (action === 'STAY') {
            return {
              ...prev,
              round3NetflixDecision: 'STAY',
              currentPlayer: 'PARAMOUNT',
              currentScreen: 'HANDOFF',
              path: [...prev.path, 'R3_NETFLIX_STAY'],
            };
          } else if (action === 'LEAVE') {
            return createEndState(
              'PARAMOUNT_WINS_R3_NETFLIX_EXIT',
              prev.currentBidPerShare,
              { ...prev, round3NetflixDecision: 'LEAVE' },
              'R3_NETFLIX_LEAVE'
            );
          }
        }

        // Step 2: Paramount responds (under 5-sec timer)
        if (player === 'PARAMOUNT') {
          if (action === 'BID_HIGHER') {
            const nextVal = resolveNextBidValue(3, 'PARAMOUNT', prev.currentBidPerShare);
            const totalVal = calculateTotalBid(nextVal);
            const logKey = nextVal >= 32 ? 'R3_PARAMOUNT_BID_32' : 'R3_PARAMOUNT_BID_31';
            return {
              ...prev,
              currentBidPerShare: nextVal,
              currentBidTotal: totalVal,
              bidHolder: 'PARAMOUNT',
              round3ParamountDecision: 'BID_HIGHER',
              timerActive: false,
              currentRound: 4,
              currentPlayer: 'NETFLIX',
              currentScreen: 'PUBLIC',
              path: [...prev.path, logKey],
            };
          } else if (action === 'LEAVE') {
            return createEndState(
              'NETFLIX_WINS_R3',
              prev.currentBidPerShare,
              { ...prev, round3ParamountDecision: 'LEAVE', timerActive: false },
              'R3_PARAMOUNT_LEAVE'
            );
          }
        }
      }

      // ─── ROUND 4 ──────────────────────────────────────────
      if (round === 4) {
        // Step 1: Netflix decides first
        if (player === 'NETFLIX') {
          if (action === 'BID_HIGHER') {
            const nextVal = 32.5;
            const totalVal = calculateTotalBid(nextVal);
            return {
              ...prev,
              currentBidPerShare: nextVal,
              currentBidTotal: totalVal,
              bidHolder: 'NETFLIX',
              round4NetflixDecision: 'BID_HIGHER',
              currentPlayer: 'PARAMOUNT',
              currentScreen: 'HANDOFF',
              path: [...prev.path, 'R4_NETFLIX_BID_32_50'],
            };
          } else if (action === 'LEAVE') {
            // Netflix leaves in R4 -> Paramount wins either at clean valuation or strategic irony
            const pBid = prev.currentBidPerShare;
            if (pBid <= 30) {
              return createEndState(
                'PARAMOUNT_WINS_R4_STRATEGIC_IRONY',
                pBid,
                { ...prev, round4NetflixDecision: 'LEAVE' },
                'R4_NETFLIX_LEAVE'
              );
            } else {
              return createEndState(
                'PARAMOUNT_WINS_R4_REGULATORY',
                pBid,
                { ...prev, round4NetflixDecision: 'LEAVE' },
                'R4_NETFLIX_LEAVE'
              );
            }
          }
        }

        // Step 2: Paramount responds
        if (player === 'PARAMOUNT') {
          if (action === 'BID_HIGHER') {
            // Paramount bids theoretical ceiling ($33/share)
            const ceilingPrice = 33;
            return createEndState(
              'PARAMOUNT_WINS_R4_REGULATORY',
              ceilingPrice,
              { ...prev, round4ParamountDecision: 'BID_HIGHER' },
              'R4_PARAMOUNT_BID_33'
            );
          } else if (action === 'LEAVE') {
            const netflixBid = prev.currentBidPerShare;
            if (netflixBid <= 29) {
              return createEndState(
                'NETFLIX_WINS_R4_CLEAN',
                netflixBid,
                { ...prev, round4ParamountDecision: 'LEAVE' },
                'R4_PARAMOUNT_LEAVE'
              );
            } else {
              return createEndState(
                'NETFLIX_WINS_R4_CAPITAL_FAIL',
                netflixBid,
                { ...prev, round4ParamountDecision: 'LEAVE' },
                'R4_PARAMOUNT_LEAVE'
              );
            }
          }
        }
      }

      return prev;
    });
  };

  // Reset Game to Landing
  const handleRestart = () => {
    cancelTimer();
    setGameState({
      ...INITIAL_GAME_STATE,
      currentScreen: 'LANDING',
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Debug scenario loader
  const handleLoadScenarioState = (scenarioId: EndScenarioId) => {
    cancelTimer();
    let price = 22;
    if (scenarioId === 'PARAMOUNT_WINS_R1_EARLY') price = 19;
    if (scenarioId === 'PARAMOUNT_WINS_R2_NETFLIX_EXIT') price = 22;
    if (scenarioId === 'NETFLIX_WINS_R2_PARAMOUNT_EXIT') price = 28;
    if (scenarioId === 'NETFLIX_WINS_R2_TIEBREAK') price = 22;
    if (scenarioId === 'PARAMOUNT_WINS_R3_NETFLIX_EXIT') price = 29;
    if (scenarioId === 'NETFLIX_WINS_R3') price = 30;
    if (scenarioId === 'PARAMOUNT_WINS_R4_REGULATORY') price = 33;
    if (scenarioId === 'NETFLIX_WINS_R4_CLEAN') price = 28;
    if (scenarioId === 'NETFLIX_WINS_R4_CAPITAL_FAIL') price = 32.5;
    if (scenarioId === 'PARAMOUNT_WINS_R4_STRATEGIC_IRONY') price = 30.5;

    setGameState(
      createEndState(scenarioId, price, { ...INITIAL_GAME_STATE }, `SIMULATE_${scenarioId}`)
    );
    setInspectorOpen(false);
  };

  const handleOpenDevAccess = () => {
    setDevModalOpen(true);
  };

  const handleDevAccessSuccess = () => {
    setDevModalOpen(false);
    setPrevScreenBeforeDevTree(gameState.currentScreen);
    setGameState((prev) => ({
      ...prev,
      currentScreen: 'DECISION_TREE',
    }));
  };

  const handleReturnFromDevTree = () => {
    setGameState((prev) => ({
      ...prev,
      currentScreen: prevScreenBeforeDevTree || 'LANDING',
    }));
  };

  const showHeader =
    gameState.currentScreen !== 'LANDING' &&
    gameState.currentScreen !== 'HANDOFF' &&
    gameState.currentScreen !== 'DECISION_TREE';

  return (
    <div
      className={`min-h-screen bg-[#0a0a0f] text-[#f0f0f0] flex flex-col justify-between selection:bg-[#c9a84c] selection:text-[#0a0a0f] relative ${
        screenFlash ? 'timeout-flash' : ''
      }`}
    >
      {/* Persistent Tug-of-War Header (Screens 2, 4, 5) */}
      {showHeader && <TugOfWarHeader gameState={gameState} />}

      {/* Screen Router */}
      <main className="flex-1 flex flex-col justify-center w-full">
        {gameState.currentScreen === 'LANDING' && (
          <LandingScreen
            onBegin={handleBeginGame}
            onOpenDevAccess={handleOpenDevAccess}
          />
        )}

        {gameState.currentScreen === 'PUBLIC' && (
          <PublicScreen
            gameState={gameState}
            onProceedToHandoff={handleProceedToHandoff}
          />
        )}

        {gameState.currentScreen === 'HANDOFF' && gameState.currentPlayer && (
          <HandoffScreen
            targetPlayer={gameState.currentPlayer}
            round={gameState.currentRound}
            onConfirmPlayer={handleConfirmPlayer}
          />
        )}

        {gameState.currentScreen === 'PRIVATE' && (
          <PrivateScreen
            gameState={gameState}
            onSelectAction={handleSelectAction}
          />
        )}

        {gameState.currentScreen === 'OUTCOME' && (
          <OutcomeScreen
            gameState={gameState}
            onPlayAgain={handleRestart}
            onOpenInspector={() => setInspectorOpen(true)}
          />
        )}

        {gameState.currentScreen === 'DECISION_TREE' && (
          <DecisionTreeScreen
            onReturnToGame={handleReturnFromDevTree}
            onJumpToScenario={handleLoadScenarioState}
          />
        )}
      </main>

      {/* Password Modal for Developer Access */}
      <DeveloperPasswordModal
        isOpen={devModalOpen}
        onClose={() => setDevModalOpen(false)}
        onSuccess={handleDevAccessSuccess}
      />

      {/* Persistent subtle footer / Debug drawer */}
      {showHeader && (
        <footer className="w-full border-t border-[#1e1e2e] py-3 px-4 bg-[#0a0a0f] text-center text-xs text-[#888899]">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span className="font-cinzel text-[11px] tracking-wider text-[#888899]">
              THE WBD TAKEOVER · M&amp;A SIMULATION
            </span>
            <div className="flex items-center gap-4 text-[11px]">
              <button
                onClick={() => setInspectorOpen(!inspectorOpen)}
                className="text-[#888899] hover:text-[#c9a84c] transition-colors cursor-pointer underline"
              >
                {inspectorOpen ? 'Hide Scenarios' : 'Inspect All 9 Scenarios'}
              </button>
              <button
                onClick={handleRestart}
                className="text-[#888899] hover:text-white transition-colors cursor-pointer"
              >
                Restart Game
              </button>
            </div>
          </div>

          {inspectorOpen && (
            <div className="max-w-4xl mx-auto mt-4 pt-4 border-t border-[#1e1e2e] text-left">
              <DecisionTreeInspector
                currentGameState={gameState}
                onLoadScenarioState={handleLoadScenarioState}
              />
            </div>
          )}
        </footer>
      )}
    </div>
  );
}
