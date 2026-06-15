import { describe, it, expect } from 'vitest'
import { basicStrategy } from '../lib/game/basicStrategy'
import { recommendedBet } from '../lib/game/betSizing'
import { Card, Hand, Rank, Suit } from '../lib/game/types'

function makeCard(rank: Rank, suit: Suit = Suit.Spades): Card {
  return { id: `${rank}-${suit}`, rank, suit, isFaceDown: false }
}

function makeHand(ranks: Rank[], bet = 10): Hand {
  return { cards: ranks.map(r => makeCard(r)), bet }
}

describe('basicStrategy', () => {
  it('always split aces', () => {
    const hand = makeHand([Rank.Ace, Rank.Ace])
    const upcard = makeCard(Rank.Six)
    expect(basicStrategy(hand, upcard)).toBe('split')
  })

  it('always split 8s', () => {
    const hand = makeHand([Rank.Eight, Rank.Eight])
    const upcard = makeCard(Rank.Ten)
    expect(basicStrategy(hand, upcard)).toBe('split')
  })

  it('never split 5s — double vs 5', () => {
    const hand = makeHand([Rank.Five, Rank.Five])
    const upcard = makeCard(Rank.Five)
    const action = basicStrategy(hand, upcard)
    expect(['doubleDown', 'hit']).toContain(action)
  })

  it('never split 10s — stand', () => {
    const hand = makeHand([Rank.Ten, Rank.Ten])
    const upcard = makeCard(Rank.Six)
    expect(basicStrategy(hand, upcard)).toBe('stand')
  })

  it('hard 17 vs ace → stand', () => {
    const hand = makeHand([Rank.Ten, Rank.Seven])
    const upcard = makeCard(Rank.Ace)
    expect(basicStrategy(hand, upcard)).toBe('stand')
  })

  it('soft 18 vs 6 → doubleDown', () => {
    const hand = makeHand([Rank.Ace, Rank.Seven])
    const upcard = makeCard(Rank.Six)
    expect(basicStrategy(hand, upcard)).toBe('doubleDown')
  })

  it('soft 18 vs 6 → hit when canDouble false', () => {
    const hand = makeHand([Rank.Ace, Rank.Seven])
    const upcard = makeCard(Rank.Six)
    expect(basicStrategy(hand, upcard, { canDouble: false })).toBe('hit')
  })

  it('hard 16 vs 10 → surrender', () => {
    const hand = makeHand([Rank.Ten, Rank.Six])
    const upcard = makeCard(Rank.Ten)
    expect(basicStrategy(hand, upcard)).toBe('surrender')
  })

  it('hard 16 vs 10 → hit when canSurrender false', () => {
    const hand = makeHand([Rank.Ten, Rank.Six])
    const upcard = makeCard(Rank.Ten)
    expect(basicStrategy(hand, upcard, { canSurrender: false })).toBe('hit')
  })

  it('hard 11 vs 5 → doubleDown', () => {
    const hand = makeHand([Rank.Six, Rank.Five])
    const upcard = makeCard(Rank.Five)
    expect(basicStrategy(hand, upcard)).toBe('doubleDown')
  })

  it('hard 8 vs anything → hit', () => {
    const hand = makeHand([Rank.Five, Rank.Three])
    const upcard = makeCard(Rank.Seven)
    expect(basicStrategy(hand, upcard)).toBe('hit')
  })

  it('hard 12 vs 4 → stand', () => {
    const hand = makeHand([Rank.Ten, Rank.Two])
    const upcard = makeCard(Rank.Four)
    expect(basicStrategy(hand, upcard)).toBe('stand')
  })

  it('hard 15 vs 10 → surrender', () => {
    const hand = makeHand([Rank.Ten, Rank.Five])
    const upcard = makeCard(Rank.Ten)
    expect(basicStrategy(hand, upcard)).toBe('surrender')
  })

  it('hard 9 vs 5 → doubleDown', () => {
    const hand = makeHand([Rank.Five, Rank.Four])
    const upcard = makeCard(Rank.Five)
    expect(basicStrategy(hand, upcard)).toBe('doubleDown')
  })
})

describe('recommendedBet', () => {
  it('TC < 2 returns min', () => {
    expect(recommendedBet(0, 10)).toBe(10)
    expect(recommendedBet(1, 10)).toBe(10)
  })

  it('TC 2 returns 2x', () => {
    expect(recommendedBet(2, 10)).toBe(20)
  })

  it('TC 3 returns 4x', () => {
    expect(recommendedBet(3, 10)).toBe(40)
  })

  it('TC 4 returns 6x', () => {
    expect(recommendedBet(4, 10)).toBe(60)
  })

  it('TC 5 returns 8x', () => {
    expect(recommendedBet(5, 10)).toBe(80)
  })
})
