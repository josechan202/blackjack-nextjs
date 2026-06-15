export interface HeatState {
  level: number
  events: HeatEvent[]
  pitBossWatching: boolean
  shuffleUpForced: boolean
  backedOff: boolean
}

export type HeatEvent = 'betSpreadLow' | 'betSpreadHigh' | 'winStreak' | 'consecutiveHighBets'

export class HeatTracker {
  private _state: HeatState = { level: 0, events: [], pitBossWatching: false, shuffleUpForced: false, backedOff: false }
  private consecutiveHighBets = 0
  private winStreak = 0
  private readonly minBet: number

  constructor(minBet: number) { this.minBet = minBet }

  get state(): HeatState { return this._state }

  reportBet(currentBet: number): void {
    const spread = currentBet / this.minBet
    let delta = 0
    const events: HeatEvent[] = []

    if (spread > 8) { delta += 40; events.push('betSpreadHigh') }
    else if (spread > 4) { delta += 20; events.push('betSpreadLow') }

    if (spread >= 3) {
      this.consecutiveHighBets++
      if (this.consecutiveHighBets >= 3) { delta += 15; events.push('consecutiveHighBets') }
    } else { this.consecutiveHighBets = 0 }

    this.updateLevel(delta, events)
  }

  reportResult(won: boolean): void {
    if (won) { this.winStreak++; if (this.winStreak >= 5) this.updateLevel(10, ['winStreak']) }
    else { this.winStreak = 0 }
  }

  reset(): void {
    this._state = { level: 0, events: [], pitBossWatching: false, shuffleUpForced: false, backedOff: false }
    this.consecutiveHighBets = 0; this.winStreak = 0
  }

  private updateLevel(delta: number, events: HeatEvent[]): void {
    const level = Math.min(100, this._state.level + delta)
    this._state = {
      level, events: [...this._state.events, ...events],
      pitBossWatching: level >= 60, shuffleUpForced: level >= 80, backedOff: level >= 100
    }
  }
}
