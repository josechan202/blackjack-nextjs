import { Card, Rank, Suit } from './types'
import { v4 as uuid } from 'uuid'

export class Shoe {
  cards: Card[]
  readonly deckCount: number

  constructor(deckCount: number) {
    this.deckCount = deckCount
    this.cards = this.build()
  }

  private build(): Card[] {
    const deck: Card[] = []
    for (let d = 0; d < this.deckCount; d++) {
      for (const suit of Object.values(Suit)) {
        for (const rank of Object.values(Rank)) {
          deck.push({ id: uuid(), rank, suit, isFaceDown: false })
        }
      }
    }
    return deck
  }

  shuffle(): void {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]]
    }
  }

  deal(): Card | undefined { return this.cards.shift() }

  get penetration(): number {
    const total = this.deckCount * 52
    return (total - this.cards.length) / total
  }

  reset(): void { this.cards = this.build() }
}
