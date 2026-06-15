import { describe, it, expect } from 'vitest'
import { HeatTracker } from '../lib/game/heat'

describe('HeatTracker', () => {
  it('adds 40 heat for spread >8x', () => {
    const h = new HeatTracker(10)
    h.reportBet(100)
    expect(h.state.level).toBe(40)
  })
  it('clamps at 100', () => {
    const h = new HeatTracker(10)
    for (let i = 0; i < 5; i++) h.reportBet(100)
    expect(h.state.level).toBe(100)
  })
})
