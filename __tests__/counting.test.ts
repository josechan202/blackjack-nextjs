import { describe, it, expect } from 'vitest'
import { CountingSystem, CountingEngine } from '../lib/game/counting'
import { Rank } from '../lib/game/types'

describe('CountingSystem', () => {
  it('allSystems returns 11 systems', () => {
    expect(CountingSystem.allSystems(6).length).toBe(11)
  })
  it('Hi-Lo sums to zero over full deck', () => {
    const sys = CountingSystem.hiLo
    const sum = Object.values(Rank).map(r => sys.tags[r] ?? 0).reduce((a, b) => a + b, 0)
    expect(sum).toBe(0)
  })
  it('all balanced systems sum to zero', () => {
    for (const sys of CountingSystem.allSystems(6).filter(s => s.isBalanced)) {
      const sum = Object.values(Rank).map(r => sys.tags[r] ?? 0).reduce((a, b) => a + b, 0)
      expect(sum).toBe(0)
    }
  })
})

describe('CountingEngine', () => {
  it('tracks running count', () => {
    const engine = new CountingEngine(CountingSystem.hiLo, 6)
    engine.addCard({ rank: Rank.Five, suit: 'clubs' as any, isFaceDown: false, id: '1' })
    expect(engine.runningCount).toBe(1)
  })
  it('rank counts decrement', () => {
    const engine = new CountingEngine(CountingSystem.hiLo, 1)
    engine.addCard({ rank: Rank.Ace, suit: 'spades' as any, isFaceDown: false, id: '1' })
    expect(engine.rankCounts[Rank.Ace]).toBe(3)
  })
})
