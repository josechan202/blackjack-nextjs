import { Hand, GameRules, handTotal, isBust, isBlackjack } from './types'

export type Outcome = 'win' | 'lose' | 'push' | 'blackjack'

export function calculatePayout(playerHand: Hand, dealerHand: Hand, rules: GameRules): { outcome: Outcome; amount: number } {
  if (isBust(playerHand)) return { outcome: 'lose', amount: -playerHand.bet }
  if (isBust(dealerHand)) return { outcome: 'win', amount: playerHand.bet }
  if (isBlackjack(playerHand) && !isBlackjack(dealerHand))
    return { outcome: 'blackjack', amount: playerHand.bet * rules.blackjackPayout }
  const pt = handTotal(playerHand), dt = handTotal(dealerHand)
  if (pt > dt) return { outcome: 'win', amount: playerHand.bet }
  if (pt < dt) return { outcome: 'lose', amount: -playerHand.bet }
  return { outcome: 'push', amount: 0 }
}
