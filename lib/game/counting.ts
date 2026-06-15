import { Card, Rank } from './types'

type TagMap = Partial<Record<Rank, number>>

export interface CountingSystemDef {
  id: string
  name: string
  tags: TagMap
  isBalanced: boolean
  initialRunningCount: (deckCount: number) => number
  isHalfStep: boolean
}

export class CountingSystem implements CountingSystemDef {
  constructor(
    public id: string,
    public name: string,
    public tags: TagMap,
    public isBalanced: boolean,
    public initialRunningCount: (deckCount: number) => number,
    public isHalfStep: boolean = false
  ) {}

  tagValue(rank: Rank): number { return this.tags[rank] ?? 0 }

  static readonly hiLo = new CountingSystem('hi-lo', 'Hi-Lo',
    { '2':1,'3':1,'4':1,'5':1,'6':1,'7':0,'8':0,'9':0,'10':-1,'J':-1,'Q':-1,'K':-1,'A':-1 } as TagMap,
    true, () => 0)

  static readonly ko = new CountingSystem('ko', 'KO',
    { '2':1,'3':1,'4':1,'5':1,'6':1,'7':1,'8':0,'9':0,'10':-1,'J':-1,'Q':-1,'K':-1,'A':-1 } as TagMap,
    false, (d) => -4 * d)

  static readonly hiOptI = new CountingSystem('hi-opt-i', 'Hi-Opt I',
    { '2':0,'3':1,'4':1,'5':1,'6':1,'7':0,'8':0,'9':0,'10':-1,'J':-1,'Q':-1,'K':-1,'A':0 } as TagMap,
    true, () => 0)

  static readonly hiOptII = new CountingSystem('hi-opt-ii', 'Hi-Opt II',
    { '2':1,'3':1,'4':2,'5':2,'6':1,'7':1,'8':0,'9':0,'10':-2,'J':-2,'Q':-2,'K':-2,'A':0 } as TagMap,
    true, () => 0)

  static readonly omegaII = new CountingSystem('omega-ii', 'Omega II',
    { '2':1,'3':1,'4':2,'5':2,'6':2,'7':1,'8':0,'9':-1,'10':-2,'J':-2,'Q':-2,'K':-2,'A':0 } as TagMap,
    true, () => 0)

  static readonly zenCount = new CountingSystem('zen', 'Zen Count',
    { '2':1,'3':1,'4':2,'5':2,'6':2,'7':1,'8':0,'9':0,'10':-2,'J':-2,'Q':-2,'K':-2,'A':-1 } as TagMap,
    true, () => 0)

  static readonly halves = new CountingSystem('halves', 'Halves',
    { '2':1,'3':2,'4':2,'5':3,'6':2,'7':1,'8':0,'9':-1,'10':-2,'J':-2,'Q':-2,'K':-2,'A':-2 } as TagMap,
    true, () => 0, true)

  // Revere Point Count: tags sum to -1 (A=-4 makes it unbalanced), isBalanced: false
  static readonly reverePointCount = new CountingSystem('rpc', 'Revere Point Count',
    { '2':1,'3':2,'4':2,'5':3,'6':2,'7':1,'8':0,'9':0,'10':-2,'J':-2,'Q':-2,'K':-2,'A':-4 } as TagMap,
    false, () => 0)

  static readonly red7 = new CountingSystem('red7', 'Red 7',
    { '2':1,'3':1,'4':1,'5':1,'6':1,'7':1,'8':0,'9':0,'10':-1,'J':-1,'Q':-1,'K':-1,'A':-1 } as TagMap,
    false, (d) => -2 * d)

  static readonly kissIII = new CountingSystem('kiss-iii', 'KISS III',
    { '2':1,'3':1,'4':1,'5':1,'6':1,'7':1,'8':0,'9':0,'10':-1,'J':-1,'Q':-1,'K':-1,'A':0 } as TagMap,
    false, (d) => -2 * d)

  static readonly ustonAPC = new CountingSystem('uston-apc', 'Uston APC',
    { '2':1,'3':2,'4':2,'5':3,'6':2,'7':2,'8':1,'9':-1,'10':-3,'J':-3,'Q':-3,'K':-3,'A':0 } as TagMap,
    true, () => 0)

  static allSystems(deckCount: number): CountingSystem[] {
    return [
      CountingSystem.hiLo, CountingSystem.ko, CountingSystem.red7, CountingSystem.kissIII,
      CountingSystem.hiOptI, CountingSystem.zenCount, CountingSystem.halves,
      CountingSystem.reverePointCount, CountingSystem.hiOptII, CountingSystem.omegaII,
      CountingSystem.ustonAPC,
    ]
  }
}

export class CountingEngine {
  private _runningCount: number
  private _cardsDealt: number = 0
  private _rankCounts: Record<Rank, number>

  constructor(public system: CountingSystem, public deckCount: number) {
    this._runningCount = system.initialRunningCount(deckCount)
    this._rankCounts = Object.fromEntries(
      Object.values(Rank).map(r => [r, deckCount * 4])
    ) as Record<Rank, number>
  }

  get runningCount(): number { return this._runningCount }
  get cardsDealt(): number { return this._cardsDealt }
  get rankCounts(): Record<Rank, number> { return { ...this._rankCounts } }
  get cardsRemaining(): number { return this.deckCount * 52 - this._cardsDealt }
  get decksRemaining(): number { return Math.max(this.cardsRemaining / 52, 0.5) }
  get penetration(): number { return this._cardsDealt / (this.deckCount * 52) }

  get trueCount(): number {
    if (!this.system.isBalanced) return this._runningCount
    const raw = this._runningCount / this.decksRemaining
    return this.system.isHalfStep ? raw / 2 : raw
  }

  get trueCountRounded(): number { return Math.round(this.trueCount) }
  get trueCountHalfRounded(): number { return Math.round(this.trueCount * 2) / 2 }
  get estimatedEV(): number { return (this.trueCount - 1) * 0.005 }

  addCard(card: Card): void {
    if (card.isFaceDown) return
    this._runningCount += this.system.tagValue(card.rank)
    this._cardsDealt++
    this._rankCounts[card.rank] = (this._rankCounts[card.rank] ?? this.deckCount * 4) - 1
  }

  reset(): void {
    this._runningCount = this.system.initialRunningCount(this.deckCount)
    this._cardsDealt = 0
    this._rankCounts = Object.fromEntries(
      Object.values(Rank).map(r => [r, this.deckCount * 4])
    ) as Record<Rank, number>
  }
}
