import { create } from 'zustand'
import { CountingSystem } from '@/lib/game/counting'
import { Rank, Suit } from '@/lib/game/types'
import { v4 as uuid } from 'uuid'

interface RCSprintState {
  system: CountingSystem
  cards: Array<{ rank: Rank; suit: Suit; id: string }>
  cardIndex: number
  runningCount: number
  checkpointAt: number
  pendingCheckpoint: boolean
  userCheckpointAnswer: number | null
  correct: number
  incorrect: number
  isComplete: boolean
  totalCards: number
  nextCard: () => void
  submitCheckpoint: (answer: number) => void
  restart: (system?: CountingSystem) => void
}

const randomCard = (): { rank: Rank; suit: Suit; id: string } => ({
  rank: Object.values(Rank)[Math.floor(Math.random() * 13)] as Rank,
  suit: Object.values(Suit)[Math.floor(Math.random() * 4)] as Suit,
  id: uuid()
})

export const useRCSprintStore = create<RCSprintState>((set, get) => ({
  system: CountingSystem.hiLo,
  cards: [],
  cardIndex: 0,
  runningCount: 0,
  checkpointAt: 10,
  pendingCheckpoint: false,
  userCheckpointAnswer: null,
  correct: 0,
  incorrect: 0,
  isComplete: false,
  totalCards: 52,

  nextCard: () => {
    const { cardIndex, totalCards, runningCount, system, checkpointAt } = get()
    if (cardIndex >= totalCards) { set({ isComplete: true }); return }
    const card = randomCard()
    const newRC = runningCount + system.tagValue(card.rank)
    const newIndex = cardIndex + 1
    const atCheckpoint = newIndex % checkpointAt === 0 && newIndex > 0
    set({
      cards: [...get().cards, card],
      cardIndex: newIndex,
      runningCount: newRC,
      pendingCheckpoint: atCheckpoint,
      userCheckpointAnswer: null
    })
  },

  submitCheckpoint: (answer) => {
    const { runningCount, correct, incorrect } = get()
    const isCorrect = answer === runningCount
    set({
      userCheckpointAnswer: answer,
      correct: correct + (isCorrect ? 1 : 0),
      incorrect: incorrect + (isCorrect ? 0 : 1),
      pendingCheckpoint: false
    })
    setTimeout(() => get().nextCard(), 400)
  },

  restart: (system) => {
    const sys = system ?? get().system
    const initialRC = sys.initialRunningCount(6)
    set({
      system: sys,
      cards: [],
      cardIndex: 0,
      runningCount: initialRC,
      pendingCheckpoint: false,
      userCheckpointAnswer: null,
      correct: 0,
      incorrect: 0,
      isComplete: false
    })
    get().nextCard()
  }
}))
