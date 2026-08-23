import { GameState, EndScenarioId, EndScenarioData, PlayerId } from '../types';

export const SHARES_OUTSTANDING = 2.4; // 2.4 billion shares

export function calculateTotalBid(perShare: number): number {
  return Number((perShare * SHARES_OUTSTANDING).toFixed(2));
}

export function formatCurrency(perShare: number, totalBillion?: number): string {
  const total = totalBillion ?? calculateTotalBid(perShare);
  const formattedPerShare = perShare % 1 === 0 ? `$${perShare}` : `$${perShare.toFixed(2)}`;
  return `${formattedPerShare}/share ($${total.toFixed(1)} billion)`;
}

export const END_SCENARIOS: Record<EndScenarioId, EndScenarioData> = {
  PARAMOUNT_WINS_R1_EARLY: {
    id: 'PARAMOUNT_WINS_R1_EARLY',
    title: 'Round 1 Early Win: Netflix Sits Out',
    winner: 'PARAMOUNT',
    priceDescription: '$19/share ($45.6 billion)',
    flavor: 'Netflix sat this one out. Paramount acquires WBD at the opening price. Efficient — but Paramount left no room to negotiate.',
  },
  PARAMOUNT_WINS_R2_NETFLIX_EXIT: {
    id: 'PARAMOUNT_WINS_R2_NETFLIX_EXIT',
    title: 'Round 2 Exit: Netflix Blinks',
    winner: 'PARAMOUNT',
    priceDescription: '$22/share ($52.8 billion)',
    flavor: "Netflix entered but didn't stay. Paramount wins WBD at a modest premium. Netflix blinked first.",
  },
  NETFLIX_WINS_R2_PARAMOUNT_EXIT: {
    id: 'NETFLIX_WINS_R2_PARAMOUNT_EXIT',
    title: 'Round 2 Exit: Paramount Walks',
    winner: 'NETFLIX',
    priceDescription: 'Current bid at exit',
    flavor: 'Paramount walked away. Netflix wins WBD. The question now is what Netflix actually plans to do with the cable assets.',
  },
  NETFLIX_WINS_R2_TIEBREAK: {
    id: 'NETFLIX_WINS_R2_TIEBREAK',
    title: 'Round 2 Tie-Breaker: WBD Preference & Timeout',
    winner: 'NETFLIX',
    priceDescription: '$22/share ($52.8 billion)',
    flavor: 'Both players held their ground — and WBD broke the tie. Netflix is the preferred buyer, and Paramount ran out of seconds. Netflix wins.',
  },
  PARAMOUNT_WINS_R3_NETFLIX_EXIT: {
    id: 'PARAMOUNT_WINS_R3_NETFLIX_EXIT',
    title: 'Round 3 Exit: Netflix Withdraws',
    winner: 'PARAMOUNT',
    priceDescription: 'Current bid at exit',
    flavor: "Netflix withdrew in Round 3. Paramount wins WBD. Netflix's participation drove the price up — Paramount paid more than it would have without a fight.",
  },
  NETFLIX_WINS_R3: {
    id: 'NETFLIX_WINS_R3',
    title: 'Round 3 Time Pressure Win: Netflix Takes WBD',
    winner: 'NETFLIX',
    priceDescription: 'Current bid at exit',
    flavor: "Paramount couldn't hold under time pressure. Netflix wins WBD — but the cable assets come with the deal. Netflix's real test begins now.",
  },
  PARAMOUNT_WINS_R4_REGULATORY: {
    id: 'PARAMOUNT_WINS_R4_REGULATORY',
    title: 'Round 4 Ceiling: Regulatory Showdown',
    winner: 'PARAMOUNT',
    priceDescription: '$33/share ($79.2 billion)',
    flavor: 'Paramount wins WBD at the ceiling price. Regulators are already paying attention. The deal is done — but the lawyers are about to get very busy.',
  },
  NETFLIX_WINS_R4_CLEAN: {
    id: 'NETFLIX_WINS_R4_CLEAN',
    title: 'Round 4 Disciplined Win: Netflix Rational Acquisition',
    winner: 'NETFLIX',
    priceDescription: 'Current bid',
    flavor: 'Paramount stepped back at the final moment. Netflix acquires WBD within its rational range. A disciplined win — though the cable question remains.',
  },
  NETFLIX_WINS_R4_CAPITAL_FAIL: {
    id: 'NETFLIX_WINS_R4_CAPITAL_FAIL',
    title: 'Round 4 Valuation Breach: Failed Acquisition',
    winner: 'NONE',
    priceDescription: 'Breached rational ceiling',
    flavor: "Netflix won the auction — but the economics don't hold. Acquiring WBD's cable liabilities at this price exceeds Netflix's rational valuation. The deal collapses. Netflix absorbs penalties. Paramount watches, quietly relieved.",
  },
  PARAMOUNT_WINS_R4_STRATEGIC_IRONY: {
    id: 'PARAMOUNT_WINS_R4_STRATEGIC_IRONY',
    title: 'Round 4 Final Turn Exit: Paramount Prevails',
    winner: 'PARAMOUNT',
    priceDescription: 'Current entry price',
    flavor: "Netflix withdrew at the threshold of the final round. Paramount secures WBD, bearing the full weight of the bid war.",
  },
};

export function getEndScenarioData(id?: EndScenarioId | null): EndScenarioData {
  if (id && END_SCENARIOS[id]) {
    return END_SCENARIOS[id];
  }
  return {
    id: 'PARAMOUNT_WINS_R1_EARLY',
    title: 'Acquisition Concluded',
    winner: 'NONE',
    priceDescription: '—',
    flavor: 'The bidding auction has concluded.',
  };
}

export const INITIAL_GAME_STATE: GameState = {
  currentRound: 1,
  currentScreen: 'LANDING',
  currentPlayer: 'NETFLIX',
  currentBidPerShare: 19,
  currentBidTotal: 45.6,
  bidHolder: 'PARAMOUNT',
  paramountActive: true,
  netflixActive: true,
  timerActive: false,
  timerSeconds: 7,
  tieBreakTriggered: false,
  round2NetflixDecision: null,
  round2ParamountDecision: null,
  round3NetflixDecision: null,
  round3ParamountDecision: null,
  round4NetflixDecision: null,
  round4ParamountDecision: null,
  gameOver: false,
  winner: null,
  finalBidPerShare: null,
  finalBidTotal: null,
  endScenario: null,
  path: ['R1_PARAMOUNT_OPEN'],
};

/**
 * Returns the higher bid value for the player at a specific round and price context.
 */
export function resolveNextBidValue(
  round: number,
  actor: PlayerId,
  currentPrice: number,
  context?: {
    round2NetflixDecision?: string | null;
    round3EntryPrice?: number;
  }
): number {
  if (round === 1) {
    if (actor === 'NETFLIX') return 22;
  }

  if (round === 2) {
    if (actor === 'NETFLIX') {
      return 28;
    }
    if (actor === 'PARAMOUNT') {
      // If Netflix bid higher ($28), Paramount bids $29
      if (currentPrice >= 28) {
        return 29;
      }
      // If Netflix stayed ($22), Paramount bids $26.50
      return 26.5;
    }
  }

  if (round === 3) {
    if (actor === 'NETFLIX') {
      if (currentPrice === 26.5) return 28;
      if (currentPrice === 28) return 29;
      if (currentPrice === 29) return 30;
      return 28;
    }
    if (actor === 'PARAMOUNT') {
      if (currentPrice === 26.5 || currentPrice === 28) {
        // If from path 26.5: Paramount bids 29.50
        return 29.5;
      }
      if (currentPrice === 29) {
        return 30.5;
      }
      if (currentPrice === 30) {
        return 31.5;
      }
      // General fallbacks based on price bracket
      if (currentPrice < 29) return 29.5;
      if (currentPrice < 30) return 30.5;
      return 31.5;
    }
  }

  if (round === 4) {
    if (actor === 'NETFLIX') {
      if (currentPrice === 29.5) return 31;
      if (currentPrice === 30) return 31.5;
      if (currentPrice === 30.5) return 32;
      if (currentPrice === 31.5) return 32.5;
      return currentPrice + 1.5;
    }
    if (actor === 'PARAMOUNT') {
      return 33; // Paramount ceiling and regulatory trigger
    }
  }

  return currentPrice + 1;
}

export function createEndState(
  scenarioId: EndScenarioId,
  finalPrice: number,
  state: GameState,
  logTag: string
): GameState {
  const scenario = END_SCENARIOS[scenarioId];
  const finalTotal = calculateTotalBid(finalPrice);
  return {
    ...state,
    gameOver: true,
    currentScreen: 'OUTCOME',
    winner: scenario.winner,
    finalBidPerShare: finalPrice,
    finalBidTotal: finalTotal,
    endScenario: scenarioId,
    timerActive: false,
    path: [...state.path, logTag],
  };
}
