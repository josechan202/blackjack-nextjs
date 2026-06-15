import { create } from 'zustand'
import { CountingEngine, CountingSystem } from '@/lib/game/counting'
import { Card } from '@/lib/game/types'

interface CountingState {
  engine: CountingEngine
  isEnabled: boolean
  overlayMode: 'off' | 'beginner' | 'intermediate' | 'advanced'
  addCard: (card: Card) => void
  reset: () => void
  setSystem: (system: CountingSystem) => void
  setOverlayMode: (mode: CountingState['overlayMode']) => void
  toggle: () => void
}

export const useCountingStore = create<CountingState>((set, get) => ({
  engine: new CountingEngine(CountingSystem.hiLo, 6),
  isEnabled: false,
  overlayMode: 'beginner',

  addCard: (card) => set(s => {
    s.engine.addCard(card)
    return { engine: s.engine }
  }),

  reset: () => set(s => { s.engine.reset(); return { engine: s.engine } }),

  setSystem: (system) => set(s => ({
    engine: new CountingEngine(system, s.engine.deckCount)
  })),

  setOverlayMode: (mode) => set({ overlayMode: mode, isEnabled: mode !== 'off' }),
  toggle: () => set(s => ({ isEnabled: !s.isEnabled })),
}))
