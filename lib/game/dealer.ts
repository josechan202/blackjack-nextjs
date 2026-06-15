import { Hand, GameRules, handTotal, isSoft } from './types'

export function dealerShouldHit(hand: Hand, rules: GameRules): boolean {
  const total = handTotal(hand)
  if (total < 17) return true
  if (total === 17 && isSoft(hand) && rules.dealerHitsOnSoft17) return true
  return false
}
