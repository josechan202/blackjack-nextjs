import { create } from 'zustand'
import { Shoe } from '@/lib/game/deck'
import { CountingEngine, CountingSystem } from '@/lib/game/counting'
import { Card, Hand, Rank, handTotal, isBust, isBlackjack, DEFAULT_RULES } from '@/lib/game/types'
import { dealerShouldHit } from '@/lib/game/dealer'
import { basicStrategy } from '@/lib/game/basicStrategy'
import { recommendedBet } from '@/lib/game/betSizing'

export type AutoplaySpeed = 'slow' | 'medium' | 'fast'

const DELAYS: Record<AutoplaySpeed, number> = {
  slow: 1500,
  medium: 700,
  fast: 250,
}

const DECK_COUNT = 6

function emptyHand(bet = 0): Hand {
  return { cards: [], bet }
}

function suitSymbol(suit: string): string {
  const map: Record<string, string> = {
    clubs: '♣', diamonds: '♦', hearts: '♥', spades: '♠',
  }
  return map[suit] ?? suit
}

function cardLabel(card: Card): string {
  return `${card.rank}${suitSymbol(card.suit)}`
}

interface AutoplayState {
  isRunning: boolean
  annotation: string
  playerHand: Hand
  dealerHand: Hand
  bankroll: number
  currentBet: number
  handsPlayed: number
  speed: AutoplaySpeed
  runningCount: number
  trueCount: number
  // actions
  start: () => void
  stop: () => void
  setSpeed: (s: AutoplaySpeed) => void
}

// Private shoe/engine live outside Zustand so they don't trigger re-renders
let shoe = new Shoe(DECK_COUNT)
let engine = new CountingEngine(CountingSystem.hiLo, DECK_COUNT)
let timeoutId: ReturnType<typeof setTimeout> | null = null

shoe.shuffle()

export const useAutoplayStore = create<AutoplayState>((set, get) => {
  function dealCard(faceDown = false): Card {
    const card = shoe.deal()!
    if (!faceDown) engine.addCard(card)
    return { ...card, isFaceDown: faceDown }
  }

  function settle(playerHand: Hand, dealerHand: Hand, bet: number): number {
    if (isBust(playerHand)) return -bet
    if (isBust(dealerHand)) return bet
    if (isBlackjack(playerHand) && !isBlackjack(dealerHand)) return bet * 1.5
    const pt = handTotal(playerHand)
    const dt = handTotal(dealerHand)
    if (pt > dt) return bet
    if (pt < dt) return -bet
    return 0
  }

  function runTick(): void {
    if (!get().isRunning) return

    const tc = engine.trueCount
    const bet = recommendedBet(Math.floor(tc), 10)

    set({
      annotation: `TC: ${tc >= 0 ? '+' : ''}${tc.toFixed(1)} → betting ${bet / 10}x min`,
      currentBet: bet,
    })

    // Deal initial 4 cards: p1, d1, p2, d2(facedown)
    const p1 = dealCard()
    const d1 = dealCard()
    const p2 = dealCard()
    const d2 = dealCard(true) // hole card

    let playerHand: Hand = { cards: [p1, p2], bet }
    const dealerVisibleHand: Hand = { cards: [d1, d2], bet: 0 }

    set({
      playerHand,
      dealerHand: dealerVisibleHand,
      runningCount: engine.runningCount,
      trueCount: engine.trueCount,
    })

    // Player decisions
    let playerDone = false
    let surrendered = false

    while (!playerDone && !isBust(playerHand)) {
      const dealerUpcard = d1
      const action = basicStrategy(playerHand, dealerUpcard, {
        canDouble: playerHand.cards.length === 2,
        canSurrender: playerHand.cards.length === 2,
      })

      const totalStr = handTotal(playerHand).toString()
      const handStr = playerHand.cards.map(cardLabel).join(' ')

      if (action === 'surrender') {
        set({ annotation: `Player ${handStr} (${totalStr}) vs ${cardLabel(d1)}: Surrender` })
        surrendered = true
        playerDone = true
      } else if (action === 'stand') {
        set({ annotation: `Player ${handStr} (${totalStr}) vs ${cardLabel(d1)}: Stand` })
        playerDone = true
      } else if (action === 'split') {
        // Treat as stand for simplicity (split is complex to simulate in autoplay)
        set({ annotation: `Player ${handStr} (${totalStr}) vs ${cardLabel(d1)}: Split (playing as stand)` })
        playerDone = true
      } else if (action === 'doubleDown') {
        const newCard = dealCard()
        playerHand = { ...playerHand, cards: [...playerHand.cards, newCard], bet: bet * 2 }
        set({
          annotation: `Player ${handStr} (${totalStr}) vs ${cardLabel(d1)}: Double Down → ${cardLabel(newCard)}`,
          playerHand,
          currentBet: bet * 2,
          runningCount: engine.runningCount,
          trueCount: engine.trueCount,
        })
        playerDone = true
      } else {
        // hit
        const newCard = dealCard()
        playerHand = { ...playerHand, cards: [...playerHand.cards, newCard] }
        set({
          annotation: `Player ${handStr} (${totalStr}) vs ${cardLabel(d1)}: Hit → ${cardLabel(newCard)}`,
          playerHand,
          runningCount: engine.runningCount,
          trueCount: engine.trueCount,
        })
        if (isBust(playerHand)) playerDone = true
      }
    }

    // Reveal hole card and run dealer
    const revealedHole = { ...d2, isFaceDown: false }
    engine.addCard(revealedHole)
    let dealerHand: Hand = { cards: [d1, revealedHole], bet: 0 }
    set({
      dealerHand,
      runningCount: engine.runningCount,
      trueCount: engine.trueCount,
    })

    const rules = DEFAULT_RULES
    while (!surrendered && !isBust(playerHand) && dealerShouldHit(dealerHand, rules)) {
      const card = dealCard()
      dealerHand = { ...dealerHand, cards: [...dealerHand.cards, card] }
      set({
        dealerHand,
        runningCount: engine.runningCount,
        trueCount: engine.trueCount,
      })
    }

    // Settle
    let delta: number
    let resultNote: string
    if (surrendered) {
      delta = -(playerHand.bet * 0.5)
      resultNote = 'Surrendered'
    } else {
      delta = settle(playerHand, dealerHand, playerHand.bet)
      resultNote = delta > 0 ? 'Win' : delta < 0 ? 'Lose' : 'Push'
    }

    const newBankroll = get().bankroll + delta
    const newHandsPlayed = get().handsPlayed + 1

    set({
      bankroll: newBankroll,
      handsPlayed: newHandsPlayed,
      annotation: `${resultNote} ${delta >= 0 ? '+' : ''}$${delta} | Bankroll: $${newBankroll.toFixed(0)}`,
    })

    // Reshuffle if past penetration
    if (shoe.penetration > 0.75) {
      shoe.reset()
      shoe.shuffle()
      engine.reset()
      set({
        annotation: (get().annotation) + ' | Reshuffling shoe...',
        runningCount: 0,
        trueCount: 0,
      })
    }

    // Schedule next hand
    if (get().isRunning) {
      timeoutId = setTimeout(runTick, DELAYS[get().speed])
    }
  }

  return {
    isRunning: false,
    annotation: 'Press Start to begin AI Play',
    playerHand: emptyHand(),
    dealerHand: emptyHand(),
    bankroll: 1000,
    currentBet: 10,
    handsPlayed: 0,
    speed: 'medium',
    runningCount: 0,
    trueCount: 0,

    start: () => {
      if (get().isRunning) return
      set({ isRunning: true, annotation: 'Starting...' })
      timeoutId = setTimeout(runTick, 100)
    },

    stop: () => {
      if (timeoutId !== null) {
        clearTimeout(timeoutId)
        timeoutId = null
      }
      set({ isRunning: false, annotation: 'Stopped.' })
    },

    setSpeed: (s) => set({ speed: s }),
  }
})
