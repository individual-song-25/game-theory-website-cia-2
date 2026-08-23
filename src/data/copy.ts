import { GameState, PlayerId } from '../types';
import { calculateTotalBid, resolveNextBidValue } from '../logic/gameEngine';

export const LANDING_COPY = {
  title: 'THE WBD TAKEOVER',
  subtitle: 'A Corporate Acquisition Simulation',
  body: 'Warner Bros. Discovery is on the market.\nTwo players. One company. Four rounds.\nOnly one walks away with the deal.',
  button: 'BEGIN ACQUISITION',
  finePrint: 'Pass-and-play · Two players · Single device',
};

export function formatPriceString(perShare: number): string {
  return perShare % 1 === 0 ? `$${perShare}` : `$${perShare.toFixed(2)}`;
}

export function formatPriceWithTotal(perShare: number, totalBillion?: number): string {
  const total = totalBillion ?? calculateTotalBid(perShare);
  return `${formatPriceString(perShare)}/share ($${total.toFixed(1)}B)`;
}

export interface PublicScreenCopy {
  roundBadge: string;
  headline: string;
  body: string;
  currentBidLabel: string;
  proceedLabel: string;
  buttonText: string;
}

export interface PrivateInfoItem {
  label: string;
  value: string;
}

export interface ActionCopy {
  id: string;
  label: string;
  hint: string;
  variant: 'netflix' | 'paramount' | 'secondary' | 'danger';
}

export interface PrivateScreenCopy {
  playerBadge: string;
  situation: string;
  currentBidLabel: string;
  privateInfo: {
    items: PrivateInfoItem[];
    footerNote: string;
  };
  decisionLabel: string;
  actions: ActionCopy[];
}

/**
 * Returns structured copy for Public screens across all rounds dynamically
 */
export function getPublicScreenCopy(state: GameState): PublicScreenCopy {
  const { currentRound, currentBidPerShare, currentBidTotal, bidHolder } = state;
  const priceFormatted = formatPriceString(currentBidPerShare);
  const totalFormatted = currentBidTotal.toFixed(1);
  const holderName =
    bidHolder === 'PARAMOUNT' ? 'Paramount' : bidHolder === 'NETFLIX' ? 'Netflix' : 'None';

  if (currentRound === 1) {
    return {
      roundBadge: 'ROUND 1 — ENTRY',
      headline: 'The Acquisition Begins',
      body: 'Warner Bros. Discovery has formally entered the market.\nTwo strategic buyers have emerged: Paramount and Netflix.\nParamount has made the opening move.\n\nThe question is whether Netflix is willing to compete.',
      currentBidLabel: `$19/share ($45.6B) — held by Paramount`,
      proceedLabel: "Netflix — it's your move.",
      buttonText: 'PROCEED TO NETFLIX →',
    };
  }

  if (currentRound === 2) {
    return {
      roundBadge: 'ROUND 2 — COMMITMENT',
      headline: 'Both Players Are In. Now What?',
      body: `Netflix entered the auction. The current bid stands at $22/share ($52.8B).\n\nThis round asks a harder question: how committed are you?\n\nNetflix moves first. Paramount responds.\nOne of you may walk away before this round ends.`,
      currentBidLabel: `$22/share ($52.8B) — held by Netflix`,
      proceedLabel: "Netflix — it's your move.",
      buttonText: 'PROCEED TO NETFLIX →',
    };
  }

  if (currentRound === 3) {
    return {
      roundBadge: 'ROUND 3 — ESCALATION',
      headline: 'The Price Is Rising. So Are the Stakes.',
      body: `Three rounds ago, this was an opening bid.\nNow it's a war.\n\nThe current price stands at\n${priceFormatted}/share ($${totalFormatted}B).\n\nNetflix moves first this round.\nParamount will have exactly 5 seconds to respond\nto whatever Netflix decides.\n\nOne wrong move — or one moment of hesitation —\nends the game.`,
      currentBidLabel: `${priceFormatted}/share ($${totalFormatted}B) — held by ${holderName}`,
      proceedLabel: "Netflix — it's your move.",
      buttonText: 'PROCEED TO NETFLIX →',
    };
  }

  // Round 4
  return {
    roundBadge: 'ROUND 4 — ENDGAME',
    headline: 'The Final Move.',
    body: `The price has crossed $28/share.\n\nAt this level, acquiring the entire Warner Bros.\nDiscovery package — studios, streaming, and cable —\nis no longer a strategic abstraction.\n\nIt is a financial commitment with real consequences.\n\nNetflix moves first. There is no timer this round.\nThink carefully.\n\nWhatever happens next ends the game.`,
    currentBidLabel: `${priceFormatted}/share ($${totalFormatted}B) — held by ${holderName}`,
    proceedLabel: 'Netflix — your final decision.',
    buttonText: 'PROCEED TO NETFLIX →',
  };
}

/**
 * Returns structured copy for Private screens for each player & round dynamically
 */
export function getPrivateScreenCopy(
  state: GameState,
  secondsRemaining?: number
): PrivateScreenCopy {
  const {
    currentRound,
    currentPlayer,
    currentBidPerShare,
    currentBidTotal,
    bidHolder,
    round2NetflixDecision,
    round3NetflixDecision,
    tieBreakTriggered,
  } = state;

  const isParamount = currentPlayer === 'PARAMOUNT';
  const player: PlayerId = isParamount ? 'PARAMOUNT' : 'NETFLIX';
  const currentPriceFormatted = formatPriceString(currentBidPerShare);
  const currentTotalFormatted = currentBidTotal.toFixed(1);
  const holderName =
    bidHolder === 'PARAMOUNT'
      ? 'Paramount'
      : bidHolder === 'NETFLIX'
      ? isParamount
        ? 'Netflix'
        : 'you'
      : 'None';

  // ═══════════════════════════════════════════════════════════
  // ROUND 1
  // ═══════════════════════════════════════════════════════════
  if (currentRound === 1 && !isParamount) {
    return {
      playerBadge: 'NETFLIX',
      situation:
        "Warner Bros. Discovery is on the table.\n\nParamount has opened at $19/share ($45.6B).\n\nYou see real value in WBD — its studios, its streaming\nlibrary, its content pipeline. The cable businesses are\na different story. They're declining, expensive to\nmaintain, and not what you came here for.\n\nBut Paramount doesn't know that.\n\nThe question right now is simple: do you want to fight\nfor this company, or do you let Paramount have it at\nthe opening price?",
      currentBidLabel: '$19/share ($45.6B) — held by Paramount',
      privateInfo: {
        items: [
          { label: 'Your Capital', value: '$85B' },
          { label: 'Your valuation of WBD (full company)', value: 'up to $28/share ($67.2B)' },
          { label: 'Your valuation of WBD (attractive assets only)', value: 'up to $30/share ($72B)' },
        ],
        footerNote: 'PRIVATE — visible only to you',
      },
      decisionLabel: 'YOUR DECISION',
      actions: [
        {
          id: 'BID',
          label: 'BID ($22.00/share)',
          hint: 'Enter the auction at $22/share ($52.8B). The fight begins.',
          variant: 'netflix',
        },
        {
          id: 'WITHDRAW',
          label: 'WITHDRAW',
          hint: 'Concede WBD to Paramount. Game ends.',
          variant: 'danger',
        },
      ],
    };
  }

  // ═══════════════════════════════════════════════════════════
  // ROUND 2
  // ═══════════════════════════════════════════════════════════
  if (currentRound === 2) {
    // NETFLIX MOVE
    if (!isParamount) {
      return {
        playerBadge: 'NETFLIX',
        situation:
          "You're in the fight. The current bid is yours at\n$22/share ($52.8B).\n\nParamount is still here. They haven't flinched.\n\nYou have three options. Raise the pressure. Hold your\nground. Or decide this company isn't worth the fight\nand walk away.\n\nRemember: you value WBD's attractive assets more than\nthe full company. At some point, the price of the whole\npackage will exceed what makes sense for you.\n\nIs that point now?",
        currentBidLabel: '$22/share ($52.8B) — held by you',
        privateInfo: {
          items: [
            { label: 'Your Capital', value: '$85B' },
            { label: 'Your rational ceiling (full WBD)', value: '$28/share ($67.2B)' },
            { label: 'Your valuation (attractive assets only)', value: '$30/share ($72B)' },
          ],
          footerNote: 'PRIVATE — visible only to you',
        },
        decisionLabel: 'YOUR DECISION',
        actions: [
          {
            id: 'BID_HIGHER',
            label: 'BID HIGHER ($28.00/share)',
            hint: 'Raise to $28/share ($67.2B). Paramount must respond.',
            variant: 'netflix',
          },
          {
            id: 'STAY',
            label: 'STAY ($22.00/share)',
            hint: 'Hold at $22/share ($52.8B). See what Paramount does.',
            variant: 'secondary',
          },
          {
            id: 'LEAVE',
            label: 'LEAVE',
            hint: 'Exit the auction. Paramount wins at $22/share ($52.8B).',
            variant: 'danger',
          },
        ],
      };
    }

    // PARAMOUNT MOVE: Tie-Breaker
    if (tieBreakTriggered) {
      return {
        playerBadge: 'PARAMOUNT',
        situation:
          "Both you and Netflix have chosen to Stay.\n\nWBD has a preference. In a tie situation, Warner Bros.\nDiscovery's board has indicated it would accept\nNetflix as the preferred buyer.\n\nIf you do nothing, Netflix wins.\n\nYou have 7 seconds to decide: raise the bid, or\nconcede the company.",
        currentBidLabel: '$22/share ($52.8B) — TIED',
        privateInfo: {
          items: [
            { label: 'Your Capital', value: '$80B' },
            { label: 'Your rational ceiling', value: '$31/share ($74.4B)' },
            { label: 'Your theoretical ceiling', value: '$33/share ($79.2B)' },
          ],
          footerNote: 'PRIVATE — visible only to you',
        },
        decisionLabel: 'DECIDE NOW',
        actions: [
          {
            id: 'BID_HIGHER',
            label: 'BID HIGHER ($26.50/share)',
            hint: 'Raise to $26.50/share ($63.6B). You break the tie.',
            variant: 'paramount',
          },
          {
            id: 'WITHDRAW',
            label: 'WITHDRAW',
            hint: "Concede. Netflix wins on WBD's preference.",
            variant: 'danger',
          },
        ],
      };
    }

    // PARAMOUNT MOVE: Path A (Netflix bid higher to $28)
    if (round2NetflixDecision === 'BID_HIGHER') {
      return {
        playerBadge: 'PARAMOUNT',
        situation:
          "Netflix just raised the bid to $28/share ($67.2B).\n\nThat's a serious move. Netflix is not bluffing — or at\nleast, that's what they want you to think.\n\nYou came here for Warner Bros. Discovery. The full\ncompany. The studios, the streaming assets, the cable\nnetworks — all of it. At the right price, this deal\nmakes strategic sense for Paramount.\n\nThe question is whether Netflix is willing to go higher\nthan you are. You don't know their ceiling.\nThey don't know yours.",
        currentBidLabel: '$28/share ($67.2B) — held by Netflix',
        privateInfo: {
          items: [
            { label: 'Your Capital', value: '$80B' },
            { label: 'Your rational ceiling', value: '$31/share ($74.4B)' },
            { label: 'Your theoretical ceiling', value: '$33/share ($79.2B)' },
          ],
          footerNote: 'PRIVATE — visible only to you',
        },
        decisionLabel: 'YOUR DECISION',
        actions: [
          {
            id: 'BID_HIGHER',
            label: 'BID HIGHER ($29.00/share)',
            hint: 'Raise to $29/share ($69.6B). You take the lead.',
            variant: 'paramount',
          },
          {
            id: 'STAY',
            label: 'STAY ($28.00/share)',
            hint: 'Hold at $28/share ($67.2B). Netflix keeps the bid. Round 3 begins.',
            variant: 'secondary',
          },
          {
            id: 'LEAVE',
            label: 'LEAVE',
            hint: 'Exit the auction. Netflix wins WBD at $28/share ($67.2B).',
            variant: 'danger',
          },
        ],
      };
    }

    // PARAMOUNT MOVE: Path B (Netflix stayed at $22)
    return {
      playerBadge: 'PARAMOUNT',
      situation:
        "Netflix held. They didn't raise — they stayed at\n$22/share ($52.8B).\n\nThat's interesting. Are they conserving capital?\nTesting your resolve? Or is $22 close to what they\nthink this company is worth?\n\nYou don't know. But you have a move to make.\n\nRaise the price. Hold where you are. Or decide\nthis isn't worth continuing.",
      currentBidLabel: '$22/share ($52.8B) — held by Netflix',
      privateInfo: {
        items: [
          { label: 'Your Capital', value: '$80B' },
          { label: 'Your rational ceiling', value: '$31/share ($74.4B)' },
          { label: 'Your theoretical ceiling', value: '$33/share ($79.2B)' },
        ],
        footerNote: 'PRIVATE — visible only to you',
      },
      decisionLabel: 'YOUR DECISION',
      actions: [
        {
          id: 'BID_HIGHER',
          label: 'BID HIGHER ($26.50/share)',
          hint: 'Raise to $26.50/share ($63.6B). You take the lead.',
          variant: 'paramount',
        },
        {
          id: 'STAY',
          label: 'STAY ($22.00/share)',
          hint: 'Hold at $22/share ($52.8B). Both players have stayed — tie-breaker activates.',
          variant: 'secondary',
        },
        {
          id: 'LEAVE',
          label: 'LEAVE',
          hint: 'Exit the auction. Netflix wins WBD at $22/share ($52.8B).',
          variant: 'danger',
        },
      ],
    };
  }

  // ═══════════════════════════════════════════════════════════
  // ROUND 3
  // ═══════════════════════════════════════════════════════════
  if (currentRound === 3) {
    const nextBid = resolveNextBidValue(3, player, currentBidPerShare);
    const nextBidTotal = calculateTotalBid(nextBid);
    const nextBidPriceStr = formatPriceString(nextBid);
    const nextBidTotalStr = nextBidTotal.toFixed(1);

    // NETFLIX MOVE
    if (!isParamount) {
      return {
        playerBadge: 'NETFLIX',
        situation: `The bid is at ${currentPriceFormatted}/share ($${currentTotalFormatted}B).\n\nYou've stayed in this fight through two rounds.\nBut the price is getting close to a number that matters:\nyour rational ceiling for acquiring the entire company.\n\nThe cable assets aren't going away. They come with the\ndeal. And at this price, you have to ask yourself:\nare you buying WBD — or are you buying a liability\nwith a great content library attached?\n\nWhatever you decide, Paramount will have 7 seconds\nto respond.\n\nMake it count.`,
        currentBidLabel: `${currentPriceFormatted}/share ($${currentTotalFormatted}B) — held by ${holderName}`,
        privateInfo: {
          items: [
            { label: 'Your Capital', value: '$85B' },
            { label: 'Your rational ceiling (full WBD)', value: '$28/share ($67.2B)' },
            { label: 'Your valuation (attractive assets only)', value: '$30/share ($72B)' },
          ],
          footerNote: 'PRIVATE — visible only to you',
        },
        decisionLabel: 'YOUR DECISION',
        actions: [
          {
            id: 'BID_HIGHER',
            label: `BID HIGHER (${nextBidPriceStr}/share)`,
            hint: `Raise to ${nextBidPriceStr}/share ($${nextBidTotalStr}B).\nParamount has 7 seconds to respond.`,
            variant: 'netflix',
          },
          {
            id: 'STAY',
            label: `STAY (${currentPriceFormatted}/share)`,
            hint: `Hold at ${currentPriceFormatted}/share.\nParamount still gets 7 seconds to respond.`,
            variant: 'secondary',
          },
          {
            id: 'LEAVE',
            label: 'LEAVE',
            hint: `Exit the auction.\nParamount wins at ${currentPriceFormatted}/share ($${currentTotalFormatted}B).`,
            variant: 'danger',
          },
        ],
      };
    }

    // PARAMOUNT MOVE (under 7s timer)
    const timerText = secondsRemaining !== undefined ? secondsRemaining : 7;
    const isNetflixBidHigher = round3NetflixDecision === 'BID_HIGHER';

    const situationText = isNetflixBidHigher
      ? `Netflix raised the bid to\n${currentPriceFormatted}/share ($${currentTotalFormatted}B).\n\nYou have 7 seconds.\n\nNetflix just escalated. They're not backing down — yet.\nBut notice: they've been willing to Stay in previous\nrounds rather than always raising.\n\nIs Netflix trying to win this company?\nOr are they driving up the price for someone else?\n\nYou have ${timerText} seconds to decide.`
      : `Netflix held. They didn't raise the bid.\n\nThe price stays at\n${currentPriceFormatted}/share ($${currentTotalFormatted}B).\n\nThis is the second time Netflix has chosen to Stay\nrather than escalate. That's worth noting.\n\nSomeone who wants the entire company — studios,\nstreaming, cable and all — tends to bid aggressively.\nNetflix is being defensive.\n\nYou have ${timerText} seconds. Raise or leave.`;

    return {
      playerBadge: 'PARAMOUNT',
      situation: situationText,
      currentBidLabel: `${currentPriceFormatted}/share ($${currentTotalFormatted}B) — held by ${
        isNetflixBidHigher ? 'Netflix' : holderName
      }`,
      privateInfo: {
        items: [
          { label: 'Your Capital', value: '$80B' },
          { label: 'Your rational ceiling', value: '$31/share ($74.4B)' },
          { label: 'Your theoretical ceiling', value: '$33/share ($79.2B)' },
        ],
        footerNote: 'PRIVATE — visible only to you',
      },
      decisionLabel: `DECIDE — ${timerText} SECONDS`,
      actions: [
        {
          id: 'BID_HIGHER',
          label: `BID HIGHER (${nextBidPriceStr}/share)`,
          hint: `Raise to ${nextBidPriceStr}/share ($${nextBidTotalStr}B).\nYou take the lead. Round 4 begins.`,
          variant: 'paramount',
        },
        {
          id: 'LEAVE',
          label: 'LEAVE',
          hint: `Exit the auction.\nNetflix wins at ${currentPriceFormatted}/share ($${currentTotalFormatted}B).`,
          variant: 'danger',
        },
      ],
    };
  }

  // ═══════════════════════════════════════════════════════════
  // ROUND 4
  // ═══════════════════════════════════════════════════════════
  // NETFLIX MOVE
  if (!isParamount) {
    const nextBid = resolveNextBidValue(4, 'NETFLIX', currentBidPerShare);
    const nextBidTotal = calculateTotalBid(nextBid);
    const nextBidPriceStr = formatPriceString(nextBid);
    const nextBidTotalStr = nextBidTotal.toFixed(1);

    return {
      playerBadge: 'NETFLIX',
      situation: `This is your final decision.\n\nThe current bid stands at\n${currentPriceFormatted}/share ($${currentTotalFormatted}B).\n\nYou came into this auction for WBD's studios and\nstreaming assets. The cable businesses were never\nreally part of the plan.\n\nAt this price, you're not just buying the content.\nYou're buying the liability.\n\nCan you justify acquiring the entire company at\n${currentPriceFormatted}/share? Or has the auction\ntaken the price past what makes strategic sense\nfor Netflix?\n\nThere is no timer. Take your time.\nThis decision ends the game.`,
      currentBidLabel: `${currentPriceFormatted}/share ($${currentTotalFormatted}B) — held by ${holderName}`,
      privateInfo: {
        items: [
          { label: 'Your Capital', value: '$85B' },
          { label: 'Your rational ceiling (full WBD)', value: '$28/share ($67.2B)' },
          { label: 'Your valuation (attractive assets only)', value: '$30/share ($72B)' },
        ],
        footerNote: 'PRIVATE — visible only to you',
      },
      decisionLabel: 'YOUR FINAL DECISION',
      actions: [
        {
          id: 'BID_HIGHER',
          label: `FINAL BID HIGHER (${nextBidPriceStr}/share)`,
          hint: `Final bid: ${nextBidPriceStr}/share ($${nextBidTotalStr}B).\nParamount gets one last response.`,
          variant: 'netflix',
        },
        {
          id: 'LEAVE',
          label: 'LEAVE',
          hint: `Concede. Paramount wins WBD at\n${currentPriceFormatted}/share ($${currentTotalFormatted}B).`,
          variant: 'danger',
        },
      ],
    };
  }

  // PARAMOUNT MOVE
  return {
    playerBadge: 'PARAMOUNT',
    situation: `Netflix has made a final bid of\n${currentPriceFormatted}/share ($${currentTotalFormatted}B).\n\nThis is it. The ceiling is $33/share ($79.2B) —\nthat's the theoretical maximum for this deal.\n\nIf you bid to $33, you win Warner Bros. Discovery.\nBut at that price, regulators will notice.\nThe acquisition will face scrutiny.\nPlan accordingly.\n\nIf you leave now, Netflix wins — but they're buying\nthe cable assets at a price that may not make\nfinancial sense for them.\n\nThere is no timer. This is your final move.`,
    currentBidLabel: `${currentPriceFormatted}/share ($${currentTotalFormatted}B) — held by Netflix`,
    privateInfo: {
      items: [
        { label: 'Your Capital', value: '$80B' },
        { label: 'Your rational ceiling', value: '$31/share ($74.4B)' },
        { label: 'Your theoretical ceiling', value: '$33/share ($79.2B)' },
      ],
      footerNote: 'PRIVATE — visible only to you',
    },
    decisionLabel: 'YOUR FINAL DECISION',
    actions: [
      {
        id: 'BID_HIGHER',
        label: 'BID THEORETICAL CEILING ($33.00/share)',
        hint: 'Bid to $33/share ($79.2B). You win WBD.\nRegulatory scrutiny follows.',
        variant: 'paramount',
      },
      {
        id: 'LEAVE',
        label: 'LEAVE',
        hint: `Step back. Netflix wins at\n${currentPriceFormatted}/share ($${currentTotalFormatted}B).\nTheir capital position will be tested.`,
        variant: 'danger',
      },
    ],
  };
}

// ═══════════════════════════════════════════════════════════
// PART 1 — OUTCOME SCREENS COPY
// ═══════════════════════════════════════════════════════════

export interface ConsequenceBadgeData {
  type: 'tiebreak' | 'regulatory' | 'collapsed' | 'overpaid';
  icon?: string;
  text: string;
  sub?: string;
}

export interface ClosingMessageData {
  text: string;
  font: 'cinzel' | 'inter';
  color: string;
  size: '16px' | '18px';
  uppercase?: boolean;
}

export interface OutcomeScreenContent {
  statusBanner: string;
  bannerVariant: 'paramount' | 'netflix' | 'gold' | 'danger';
  winnerDisplay: 'PARAMOUNT' | 'NETFLIX' | 'NO WINNER';
  winnerColor: string;
  finalPriceLabel: string;
  headline: string;
  flavorText: string;
  consequenceBadge?: ConsequenceBadgeData;
  closingMessage?: ClosingMessageData;
  strategicNote: string;
  endScenarioName: string;
}

export function getOutcomeScreenCopy(gameState: GameState): OutcomeScreenContent {
  const scenario = gameState.endScenario || 'PARAMOUNT_WINS_R1_EARLY';
  const perShare = gameState.finalBidPerShare ?? gameState.currentBidPerShare ?? 19;
  const totalB = gameState.finalBidTotal ?? calculateTotalBid(perShare);
  const perShareStr = perShare % 1 === 0 ? `$${perShare}` : `$${perShare.toFixed(2)}`;
  const totalBStr = totalB.toFixed(1);
  const dynamicPriceStr = `${perShareStr}/share ($${totalBStr}B)`;

  const paramountClosingMessage: ClosingMessageData = {
    text: 'REGULATORS ARE COMING.\nCALLING YOUR DADDY IS PARAMOUNT.',
    font: 'cinzel',
    color: '#c9a84c',
    size: '18px',
    uppercase: true,
  };

  switch (scenario) {
    case 'PARAMOUNT_WINS_R1_EARLY':
      return {
        statusBanner: 'ACQUISITION COMPLETE',
        bannerVariant: 'paramount',
        winnerDisplay: 'PARAMOUNT',
        winnerColor: '#4a90d9',
        finalPriceLabel: '$19/share ($45.6B)',
        headline: 'Warner Bros. Discovery Goes to Paramount',
        flavorText: `Netflix never entered the fight.\nParamount acquires WBD at the opening price —\n$19/share, $45.6 billion total.\n\nEfficient. Unopposed. But Paramount paid the\nfull asking price without any competitive pressure\nto justify it.\n\nSometimes the easiest win is also the most\nexpensive one.`,
        closingMessage: paramountClosingMessage,
        strategicNote:
          'Netflix walked away before the real negotiation began.\nWhether that was caution or indifference, only Netflix knows.',
        endScenarioName: 'PARAMOUNT WINS — Early Opening Round Victory',
      };

    case 'PARAMOUNT_WINS_R2_NETFLIX_EXIT':
      return {
        statusBanner: 'ACQUISITION COMPLETE',
        bannerVariant: 'paramount',
        winnerDisplay: 'PARAMOUNT',
        winnerColor: '#4a90d9',
        finalPriceLabel: '$22/share ($52.8B)',
        headline: 'Netflix Blinked First',
        flavorText: `Netflix entered the auction but didn't stay long.\nParamount wins Warner Bros. Discovery at\n$22/share — $52.8 billion total.\n\nNetflix showed interest. Then showed the door.\nParamount didn't have to fight hard to win this one —\nbut the price still rose from the opening bid.`,
        closingMessage: paramountClosingMessage,
        strategicNote:
          "Netflix's early exit may have been rational —\nor it may have been a misread of what WBD is worth.\nThe cable assets don't get cheaper with time.",
        endScenarioName: 'PARAMOUNT WINS — Netflix Round 2 Exit',
      };

    case 'NETFLIX_WINS_R2_PARAMOUNT_EXIT':
      return {
        statusBanner: 'ACQUISITION COMPLETE',
        bannerVariant: 'netflix',
        winnerDisplay: 'NETFLIX',
        winnerColor: '#ff4d4d',
        finalPriceLabel: dynamicPriceStr,
        headline: 'Paramount Stepped Away',
        flavorText: `Paramount exited in Round 2.\nNetflix wins Warner Bros. Discovery at\n${perShareStr}/share ($${totalBStr}B).\n\nNow comes the harder question: Netflix wanted WBD's\nstudios and streaming assets. The cable businesses\nwere never part of the plan.\n\nThey come with the deal anyway.\nWhat Netflix does with them next will define\nwhether this acquisition was a triumph or a trap.`,
        closingMessage: {
          text: 'A smart acquisition at a rational price.\nNetflix got what it came for.',
          font: 'inter',
          color: '#2ecc71',
          size: '16px',
        },
        strategicNote:
          'Paramount left before the real pressure began.\nWas the price already too high — or did Paramount\nsimply not believe it could win?',
        endScenarioName: 'NETFLIX WINS — Paramount Round 2 Withdrawal',
      };

    case 'NETFLIX_WINS_R2_TIEBREAK':
      return {
        statusBanner: 'ACQUISITION COMPLETE',
        bannerVariant: 'netflix',
        winnerDisplay: 'NETFLIX',
        winnerColor: '#ff4d4d',
        finalPriceLabel: '$22/share ($52.8B)',
        headline: 'WBD Chose Netflix',
        flavorText: `Both players held their ground at $22/share.\nThe bid was tied.\n\nWarner Bros. Discovery's board had already stated\na preference: in a tie, Netflix is the preferred buyer.\n\nParamount had seven seconds to break the tie.\nTime ran out.\n\nNetflix wins WBD at $22/share — $52.8 billion —\nwithout having to raise its bid.`,
        consequenceBadge: {
          type: 'tiebreak',
          text: 'WBD TIEBREAKER PREFERENCE ACTIVATED',
        },
        closingMessage: {
          text: 'Netflix wins WBD at the lowest possible price.\nDisciplined, patient, and fortunate.',
          font: 'inter',
          color: '#2ecc71',
          size: '16px',
        },
        strategicNote:
          'Paramount knew the auction rules.\nIn a tie, hesitation is a decision.\nNetflix wins — efficiently and cheaply.',
        endScenarioName: 'NETFLIX WINS — Board Tiebreaker Preference',
      };

    case 'PARAMOUNT_WINS_R3_NETFLIX_EXIT':
      return {
        statusBanner: 'ACQUISITION COMPLETE',
        bannerVariant: 'paramount',
        winnerDisplay: 'PARAMOUNT',
        winnerColor: '#4a90d9',
        finalPriceLabel: dynamicPriceStr,
        headline: 'Netflix Withdrew Under Pressure',
        flavorText: `Netflix chose not to continue in Round 3.\nParamount wins Warner Bros. Discovery at\n${perShareStr}/share ($${totalBStr}B).\n\nThree rounds of competition drove the price well above\nParamount's opening bid. Netflix's presence forced\nParamount to pay more — even though Netflix didn't win.\n\nThat's the nature of competitive auctions:\nyou don't have to win to change the outcome.`,
        closingMessage: paramountClosingMessage,
        strategicNote:
          "Netflix competed long enough to raise the acquisition cost\nfor Paramount. Whether that was the strategy all along\nremains unclear.",
        endScenarioName: 'PARAMOUNT WINS — Netflix Round 3 Exit',
      };

    case 'NETFLIX_WINS_R3':
      return {
        statusBanner: 'ACQUISITION COMPLETE',
        bannerVariant: 'netflix',
        winnerDisplay: 'NETFLIX',
        winnerColor: '#ff4d4d',
        finalPriceLabel: dynamicPriceStr,
        headline: 'Paramount Ran Out of Time',
        flavorText: `Paramount didn't decide fast enough.\nNetflix wins Warner Bros. Discovery at\n${perShareStr}/share ($${totalBStr}B).\n\nThree rounds of escalating bids. A 7-second clock.\nOne player blinked.\n\nNetflix now owns WBD — studios, streaming pipeline,\nand cable assets included. The content library is\nexactly what Netflix wanted. The cable businesses\nare the price of admission.`,
        closingMessage: {
          text: 'A competitive price, but still within reason.\nNetflix paid for the fight — and won it.',
          font: 'inter',
          color: '#c9a84c',
          size: '16px',
        },
        strategicNote:
          'Time pressure is a mechanic. Hesitation under pressure\nis a strategy failure. Paramount learned this the hard way.',
        endScenarioName: 'NETFLIX WINS — Paramount Round 3 Timeout',
      };

    case 'PARAMOUNT_WINS_R4_REGULATORY':
    case 'PARAMOUNT_WINS_R4_STRATEGIC_IRONY':
      return {
        statusBanner: 'ACQUISITION COMPLETE — WITH CONDITIONS',
        bannerVariant: 'gold',
        winnerDisplay: 'PARAMOUNT',
        winnerColor: '#4a90d9',
        finalPriceLabel: perShare === 33 ? '$33/share ($79.2B)' : dynamicPriceStr,
        headline: 'Paramount Wins. Regulators Are Watching.',
        flavorText: `Paramount has acquired Warner Bros. Discovery\nat ${perShareStr}/share — $${totalBStr} billion total.\n\nAt this price, the deal has not gone unnoticed.\nRegulators have begun scrutiny of the acquisition.\nAntitrust questions. Market concentration concerns.\nIntegration timelines under review.\n\nParamount won the company. Whether it can keep it\non these terms is a question for the lawyers.`,
        consequenceBadge: {
          type: 'regulatory',
          icon: '⚖️',
          text: 'REGULATORY SCRUTINY ACTIVATED',
          sub: 'Antitrust review in progress. Better call your attorney.',
        },
        closingMessage: paramountClosingMessage,
        strategicNote:
          `Paying $${totalBStr}B for WBD exceeds any rational valuation\nof the company's assets. Paramount wanted this deal\nbadly enough to overpay. The regulators noticed.`,
        endScenarioName: 'PARAMOUNT WINS — Regulatory Scrutiny Activated',
      };

    case 'NETFLIX_WINS_R4_CLEAN':
      return {
        statusBanner: 'ACQUISITION COMPLETE',
        bannerVariant: 'netflix',
        winnerDisplay: 'NETFLIX',
        winnerColor: '#ff4d4d',
        finalPriceLabel: dynamicPriceStr,
        headline: 'Netflix Wins in Round 4',
        flavorText: `Paramount stepped back at the final moment.\nNetflix acquires Warner Bros. Discovery at\n${perShareStr}/share ($${totalBStr}B).\n\nWinning at this stage comes at a steep cost: the valuation\nexceeds Netflix's rational ceiling for the entire WBD\nportfolio once the declining cable liabilities are factored in.`,
        consequenceBadge: {
          type: 'overpaid',
          icon: '⚠️',
          text: 'OVERPAID — ANTITRUST RISK ACTIVATED',
        },
        closingMessage: {
          text: 'YOU ARE A RICH SPOILED BRAT WHO DOES NOT KNOW WHERE AND WHEN TO SPEND THE MONEY. ENJOY YOUR TIME WITH THE REGULATORS FOR ANTITRUST LAW VIOLATIONS.',
          font: 'cinzel',
          color: '#e50914',
          size: '18px',
          uppercase: true,
        },
        strategicNote:
          "Netflix won by escalating into high valuations.\nParamount's exit left Netflix holding the company at a price\nburdened with cable liabilities and regulatory spotlight.",
        endScenarioName: 'NETFLIX WINS — Overpaid Round 4 Acquisition',
      };

    case 'NETFLIX_WINS_R4_CAPITAL_FAIL':
      return {
        statusBanner: 'ACQUISITION FAILED',
        bannerVariant: 'danger',
        winnerDisplay: 'NO WINNER',
        winnerColor: '#888899',
        finalPriceLabel: dynamicPriceStr,
        headline: 'Netflix Won the Auction. And Lost the Deal.',
        flavorText: `Netflix placed the winning bid at\n${perShareStr}/share ($${totalBStr}B).\n\nBut winning the auction and completing the acquisition\nare different things.\n\nAt this price, acquiring the full WBD package —\nincluding its declining cable assets and associated\nliabilities — exceeds Netflix's rational valuation\nof the company.\n\nThe deal structure cannot hold.\nNetflix cannot supply the capital required to\ncomplete the acquisition at this valuation.\n\nThe acquisition collapses.\nNetflix absorbs penalties, compliance costs,\nand deal-dissolution fees.\n\nParamount watches from the sidelines —\nquietly relieved.`,
        consequenceBadge: {
          type: 'collapsed',
          icon: '⚠️',
          text: 'ACQUISITION COLLAPSED — CAPITAL INSUFFICIENT',
          sub: 'Deal dissolution penalties apply.',
        },
        strategicNote:
          'Netflix bid above its own rational ceiling for\nthe entire WBD package. The cable liabilities made\nthe economics unworkable. A win on paper.\nA loss in practice.',
        endScenarioName: 'ACQUISITION FAILED — Capital Structure Collapse',
      };

    default:
      return {
        statusBanner: 'ACQUISITION COMPLETE',
        bannerVariant: 'paramount',
        winnerDisplay: 'PARAMOUNT',
        winnerColor: '#4a90d9',
        finalPriceLabel: dynamicPriceStr,
        headline: 'Warner Bros. Discovery Acquisition Complete',
        flavorText: `The auction for Warner Bros. Discovery has concluded at ${perShareStr}/share ($${totalBStr}B).`,
        strategicNote: 'Strategic acquisition completed.',
        endScenarioName: 'ACQUISITION COMPLETE',
      };
  }
}

