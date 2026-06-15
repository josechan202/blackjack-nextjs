export function recommendedBet(trueCount: number, minBet: number): number {
  if (trueCount >= 5) return minBet * 8
  if (trueCount >= 4) return minBet * 6
  if (trueCount >= 3) return minBet * 4
  if (trueCount >= 2) return minBet * 2
  return minBet
}
