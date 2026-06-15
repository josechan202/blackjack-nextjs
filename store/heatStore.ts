import { create } from 'zustand'
import { HeatTracker, HeatState } from '@/lib/game/heat'

interface HeatStoreState {
  tracker: HeatTracker
  state: HeatState
  reportBet: (bet: number) => void
  reportResult: (won: boolean) => void
  reset: () => void
}

export const useHeatStore = create<HeatStoreState>((set, get) => ({
  tracker: new HeatTracker(10),
  state: { level: 0, events: [], pitBossWatching: false, shuffleUpForced: false, backedOff: false },
  reportBet: (bet) => { get().tracker.reportBet(bet); set(s => ({ state: s.tracker.state })) },
  reportResult: (won) => { get().tracker.reportResult(won); set(s => ({ state: s.tracker.state })) },
  reset: () => { get().tracker.reset(); set(s => ({ state: s.tracker.state })) },
}))
