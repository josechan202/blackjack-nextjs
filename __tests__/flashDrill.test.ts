import { describe, it, expect, beforeEach } from 'vitest'
import { useFlashDrillStore } from '../store/flashDrillStore'

describe('FlashDrillStore', () => {
  beforeEach(() => {
    useFlashDrillStore.setState({
      currentRank: null, userAnswer: null,
      correct: 0, incorrect: 0, shown: 0, totalMs: 0, isComplete: false, shownAt: null
    })
  })

  it('increments correct on right answer', () => {
    const store = useFlashDrillStore.getState()
    store.restart()
    const state = useFlashDrillStore.getState()
    const expected = state.expectedTag
    state.submit(expected)
    expect(useFlashDrillStore.getState().correct).toBe(1)
  })

  it('increments incorrect on wrong answer', () => {
    const store = useFlashDrillStore.getState()
    store.restart()
    const state = useFlashDrillStore.getState()
    const wrong = state.expectedTag + 99
    state.submit(wrong)
    expect(useFlashDrillStore.getState().incorrect).toBe(1)
  })
})
