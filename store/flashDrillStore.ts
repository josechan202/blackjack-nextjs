import { create } from 'zustand'
import { CountingSystem } from '@/lib/game/counting'
import { Rank } from '@/lib/game/types'

interface FlashDrillState {
  system: CountingSystem
  currentRank: Rank | null
  expectedTag: number
  userAnswer: number | null
  correct: number
  incorrect: number
  shown: number
  totalMs: number
  isComplete: boolean
  cardCount: number
  shownAt: number | null
  next: () => void
  submit: (answer: number) => void
  restart: (system?: CountingSystem) => void
}

const randomRank = () => Object.values(Rank)[Math.floor(Math.random() * 13)] as Rank

export const useFlashDrillStore = create<FlashDrillState>((set, get) => ({
  system: CountingSystem.hiLo,
  currentRank: null,
  expectedTag: 0,
  userAnswer: null,
  correct: 0,
  incorrect: 0,
  shown: 0,
  totalMs: 0,
  isComplete: false,
  cardCount: 30,
  shownAt: null,

  next: () => {
    const { shown, cardCount } = get()
    if (shown >= cardCount) { set({ isComplete: true }); return }
    const rank = randomRank()
    set({ currentRank: rank, expectedTag: get().system.tagValue(rank), userAnswer: null, shownAt: Date.now() })
  },

  submit: (answer) => {
    const { expectedTag, shownAt, correct, incorrect, shown, totalMs, userAnswer } = get()
    if (userAnswer !== null) return
    const ms = Date.now() - (shownAt ?? Date.now())
    const isCorrect = answer === expectedTag
    set({
      userAnswer: answer,
      correct: correct + (isCorrect ? 1 : 0),
      incorrect: incorrect + (isCorrect ? 0 : 1),
      shown: shown + 1,
      totalMs: totalMs + ms
    })
    setTimeout(() => get().next(), 400)
  },

  restart: (system) => {
    const sys = system ?? get().system
    set({
      system: sys,
      currentRank: null,
      userAnswer: null,
      correct: 0,
      incorrect: 0,
      shown: 0,
      totalMs: 0,
      isComplete: false,
      shownAt: null
    })
    get().next()
  },
}))
