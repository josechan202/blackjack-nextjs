import { create } from 'zustand'
import { Shoe } from '@/lib/game/deck'
import { Card, Hand, GameRules, DEFAULT_RULES, isBust } from '@/lib/game/types'
import { dealerShouldHit } from '@/lib/game/dealer'
import { calculatePayout } from '@/lib/game/payout'

type Phase = 'betting' | 'playerTurn' | 'dealerTurn' | 'roundComplete'

interface GameStore {
  shoe: Shoe
  playerHand: Hand
  dealerHand: Hand
  phase: Phase
  bankroll: number
  currentBet: number
  rules: GameRules
  message: string | null
  placeBet: (amount: number) => void
  dealInitial: (addCard: (c: Card) => void) => void
  hit: (addCard: (c: Card) => void) => void
  stand: (addCard: (c: Card) => void) => void
  newRound: () => void
}

const emptyHand = (bet = 0): Hand => ({ cards: [], bet })

export const useGameStore = create<GameStore>((set, get) => ({
  shoe: (() => { const s = new Shoe(6); s.shuffle(); return s })(),
  playerHand: emptyHand(),
  dealerHand: emptyHand(),
  phase: 'betting',
  bankroll: 1000,
  currentBet: 0,
  rules: DEFAULT_RULES,
  message: null,

  placeBet: (amount) => set({ currentBet: amount }),

  dealInitial: (addCard) => {
    const { shoe, currentBet } = get()
    const deal = (faceDown = false) => {
      const card = shoe.deal()!
      if (!faceDown) addCard(card)
      return { ...card, isFaceDown: faceDown }
    }
    const p1 = deal(), d1 = deal(), p2 = deal(), d2 = deal(true)
    set({
      playerHand: { cards: [p1, p2], bet: currentBet },
      dealerHand: { cards: [d1, d2], bet: 0 },
      phase: 'playerTurn',
    })
  },

  hit: (addCard) => {
    const { shoe, playerHand } = get()
    const card = shoe.deal()!
    addCard(card)
    const updated = { ...playerHand, cards: [...playerHand.cards, card] }
    if (isBust(updated)) {
      set({ playerHand: updated, phase: 'roundComplete', message: 'Bust!' })
    } else {
      set({ playerHand: updated })
    }
  },

  stand: (addCard) => {
    const { shoe, dealerHand, playerHand, rules, bankroll } = get()
    // Reveal hole card
    const revealed = { ...dealerHand.cards[1], isFaceDown: false }
    addCard(revealed)
    let dHand = { ...dealerHand, cards: [dealerHand.cards[0], revealed] }
    // Dealer draws
    while (dealerShouldHit(dHand, rules)) {
      const card = shoe.deal()!
      addCard(card)
      dHand = { ...dHand, cards: [...dHand.cards, card] }
    }
    const { outcome, amount } = calculatePayout(playerHand, dHand, rules)
    set({ dealerHand: dHand, phase: 'roundComplete', bankroll: bankroll + amount,
      message: outcome === 'blackjack' ? 'Blackjack!' : outcome === 'win' ? 'Win!' : outcome === 'push' ? 'Push' : 'Lose' })
  },

  newRound: () => {
    const { shoe, rules } = get()
    if (shoe.penetration >= rules.penetration) { shoe.reset(); shoe.shuffle() }
    set({ playerHand: emptyHand(), dealerHand: emptyHand(), phase: 'betting', currentBet: 0, message: null })
  },
}))
