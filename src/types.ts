export type PlayerId = 'PARAMOUNT' | 'NETFLIX';
export type ScreenType = 'LANDING' | 'PUBLIC' | 'HANDOFF' | 'PRIVATE' | 'OUTCOME' | 'DECISION_TREE';

export type Round2NetflixDecision = 'BID_HIGHER' | 'STAY' | 'LEAVE';
export type Round2ParamountDecision = 'BID_HIGHER' | 'STAY' | 'LEAVE';
export type Round3NetflixDecision = 'BID_HIGHER' | 'STAY' | 'LEAVE';
export type Round3ParamountDecision = 'BID_HIGHER' | 'LEAVE';
export type Round4NetflixDecision = 'BID_HIGHER' | 'LEAVE';
export type Round4ParamountDecision = 'BID_HIGHER' | 'LEAVE';

export type EndScenarioId =
  | 'PARAMOUNT_WINS_R1_EARLY'
  | 'PARAMOUNT_WINS_R2_NETFLIX_EXIT'
  | 'NETFLIX_WINS_R2_PARAMOUNT_EXIT'
  | 'NETFLIX_WINS_R2_TIEBREAK'
  | 'PARAMOUNT_WINS_R3_NETFLIX_EXIT'
  | 'NETFLIX_WINS_R3'
  | 'PARAMOUNT_WINS_R4_REGULATORY'
  | 'PARAMOUNT_WINS_R4_STRATEGIC_IRONY'
  | 'NETFLIX_WINS_R4_CLEAN'
  | 'NETFLIX_WINS_R4_CAPITAL_FAIL';

export interface EndScenarioData {
  id: EndScenarioId;
  title: string;
  winner: PlayerId | 'NONE';
  priceDescription: string;
  flavor: string;
}

export interface GameState {
  currentRound: 1 | 2 | 3 | 4;
  currentScreen: ScreenType;
  currentPlayer: PlayerId | null;
  currentBidPerShare: number;
  currentBidTotal: number;
  bidHolder: PlayerId | null;
  paramountActive: boolean;
  netflixActive: boolean;
  timerActive: boolean;
  timerSeconds: number;
  tieBreakTriggered: boolean;
  round2NetflixDecision: Round2NetflixDecision | null;
  round2ParamountDecision: Round2ParamountDecision | null;
  round3NetflixDecision: Round3NetflixDecision | null;
  round3ParamountDecision: Round3ParamountDecision | null;
  round4NetflixDecision: Round4NetflixDecision | null;
  round4ParamountDecision: Round4ParamountDecision | null;
  gameOver: boolean;
  winner: PlayerId | 'NONE' | null;
  finalBidPerShare: number | null;
  finalBidTotal: number | null;
  endScenario: EndScenarioId | null;
  path: string[];
}
