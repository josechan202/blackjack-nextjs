import { Card, Hand, Rank, cardValue, handTotal, isSoft } from './types'

export type BJAction = 'hit' | 'stand' | 'doubleDown' | 'split' | 'surrender'

function dealerValue(upcard: Card): number {
  return cardValue(upcard.rank)
}

function rankValue(rank: Rank): number {
  if (rank === Rank.Ace) return 11
  if ([Rank.Jack, Rank.Queen, Rank.King].includes(rank)) return 10
  return parseInt(rank)
}

function isPair(hand: Hand): boolean {
  if (hand.cards.length !== 2) return false
  const [a, b] = hand.cards
  // Treat all 10-value cards as equivalent for splitting (T/J/Q/K all = 10)
  return rankValue(a.rank) === rankValue(b.rank)
}

function pairRank(hand: Hand): Rank {
  return hand.cards[0].rank
}

export function basicStrategy(
  playerHand: Hand,
  dealerUpcard: Card,
  options?: { canDouble?: boolean; canSurrender?: boolean }
): BJAction {
  const canDouble = options?.canDouble ?? true
  const canSurrender = options?.canSurrender ?? true
  const dv = dealerValue(dealerUpcard)

  // Helper to replace doubleDown/surrender when not allowed
  const dd = (fallback: BJAction = 'hit'): BJAction => canDouble ? 'doubleDown' : fallback
  const surr = (fallback: BJAction = 'hit'): BJAction => canSurrender ? 'surrender' : fallback

  // --- Pairs ---
  if (isPair(playerHand)) {
    const r = pairRank(playerHand)
    const rv = rankValue(r)

    // Always split: Aces and 8s
    if (r === Rank.Ace) return 'split'
    if (r === Rank.Eight) return 'split'

    // Never split: 5s (treat as hard 10), 10s (stand)
    if (rv === 10) return 'stand'   // T/J/Q/K pairs
    if (r === Rank.Five) {
      // Fall through to hard 10 logic below
      // Double vs 2-9, hit vs 10/A
      if (dv >= 2 && dv <= 9) return dd()
      return 'hit'
    }

    // 2s/3s: split vs 2-7
    if (r === Rank.Two || r === Rank.Three) {
      return dv >= 2 && dv <= 7 ? 'split' : 'hit'
    }

    // 4s: split vs 5-6
    if (r === Rank.Four) {
      return dv >= 5 && dv <= 6 ? 'split' : 'hit'
    }

    // 6s: split vs 2-6
    if (r === Rank.Six) {
      return dv >= 2 && dv <= 6 ? 'split' : 'hit'
    }

    // 7s: split vs 2-7
    if (r === Rank.Seven) {
      return dv >= 2 && dv <= 7 ? 'split' : 'hit'
    }

    // 9s: split vs 2-9 except 7
    if (r === Rank.Nine) {
      if (dv === 7 || dv >= 10) return 'stand'
      return 'split'
    }
  }

  const total = handTotal(playerHand)
  const soft = isSoft(playerHand)

  // --- Soft totals ---
  if (soft) {
    if (total >= 19) return 'stand'

    if (total === 18) {
      if (dv >= 3 && dv <= 6) return dd('hit')
      if (dv === 2 || dv === 7 || dv === 8) return 'stand'
      return 'hit' // vs 9, 10, A
    }

    if (total === 17) {
      if (dv >= 3 && dv <= 6) return dd()
      return 'hit'
    }

    if (total === 15 || total === 16) {
      if (dv >= 4 && dv <= 6) return dd()
      return 'hit'
    }

    if (total === 13 || total === 14) {
      if (dv >= 5 && dv <= 6) return dd()
      return 'hit'
    }

    return 'hit'
  }

  // --- Hard totals ---
  if (total >= 17) return 'stand'

  if (total === 16) {
    if (dv >= 9) return surr()          // vs 9, 10, A
    if (dv >= 2 && dv <= 6) return 'stand'
    return 'hit'                        // vs 7, 8
  }

  if (total === 15) {
    if (dv === 10) return surr()
    if (dv >= 2 && dv <= 6) return 'stand'
    return 'hit'
  }

  if (total === 13 || total === 14) {
    if (dv >= 2 && dv <= 6) return 'stand'
    return 'hit'
  }

  if (total === 12) {
    if (dv >= 4 && dv <= 6) return 'stand'
    return 'hit'
  }

  if (total === 11) {
    if (dv <= 10) return dd()
    return 'hit' // vs Ace
  }

  if (total === 10) {
    if (dv >= 2 && dv <= 9) return dd()
    return 'hit'
  }

  if (total === 9) {
    if (dv >= 3 && dv <= 6) return dd()
    return 'hit'
  }

  return 'hit'
}
