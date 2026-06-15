export enum Rank {
  Two = '2', Three = '3', Four = '4', Five = '5', Six = '6',
  Seven = '7', Eight = '8', Nine = '9', Ten = '10',
  Jack = 'J', Queen = 'Q', King = 'K', Ace = 'A'
}

export enum Suit { Clubs = 'clubs', Diamonds = 'diamonds', Hearts = 'hearts', Spades = 'spades' }

export interface Card {
  id: string
  rank: Rank
  suit: Suit
  isFaceDown: boolean
}

export interface Hand {
  cards: Card[]
  bet: number
}

export interface GameRules {
  deckCount: number
  penetration: number
  dealerHitsOnSoft17: boolean
  blackjackPayout: number
  surrenderAllowed: boolean
  minBet: number
  maxBet: number
  playerCount: number
}

export const DEFAULT_RULES: GameRules = {
  deckCount: 6, penetration: 0.75, dealerHitsOnSoft17: true,
  blackjackPayout: 1.5, surrenderAllowed: true, minBet: 10, maxBet: 500, playerCount: 1
}

export function cardValue(rank: Rank): number {
  if (rank === Rank.Ace) return 11
  if ([Rank.Jack, Rank.Queen, Rank.King].includes(rank)) return 10
  return parseInt(rank)
}

export function handTotal(hand: Hand): number {
  let sum = hand.cards.filter(c => !c.isFaceDown).map(c => cardValue(c.rank)).reduce((a, b) => a + b, 0)
  let aces = hand.cards.filter(c => !c.isFaceDown && c.rank === Rank.Ace).length
  while (sum > 21 && aces > 0) { sum -= 10; aces-- }
  return sum
}

export function isBust(hand: Hand): boolean { return handTotal(hand) > 21 }
export function isBlackjack(hand: Hand): boolean {
  return hand.cards.length === 2 && handTotal(hand) === 21
}
export function isSoft(hand: Hand): boolean {
  const hardSum = hand.cards.filter(c => !c.isFaceDown)
    .map(c => c.rank === Rank.Ace ? 1 : cardValue(c.rank)).reduce((a, b) => a + b, 0)
  return hardSum !== handTotal(hand)
}
