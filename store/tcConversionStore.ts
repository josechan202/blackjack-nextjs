import { create } from 'zustand'

interface TCQuestion {
  rc: number
  decks: number
  expectedTC: number
}

interface TCConversionState {
  questions: TCQuestion[]
  currentIndex: number
  userAnswer: number | null
  correct: number
  incorrect: number
  isComplete: boolean
  totalQuestions: number
  next: () => void
  submit: (answer: number) => void
  restart: () => void
}

const generateQuestion = (): TCQuestion => {
  const rc = Math.floor(Math.random() * 21) - 10
  const decks = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4][Math.floor(Math.random() * 8)]
  const expectedTC = Math.round(rc / decks)
  return { rc, decks, expectedTC }
}

export const useTCConversionStore = create<TCConversionState>((set, get) => ({
  questions: [],
  currentIndex: 0,
  userAnswer: null,
  correct: 0,
  incorrect: 0,
  isComplete: false,
  totalQuestions: 20,

  next: () => {
    const { currentIndex, totalQuestions } = get()
    if (currentIndex >= totalQuestions) { set({ isComplete: true }); return }
    set({ userAnswer: null })
  },

  submit: (answer) => {
    const { questions, currentIndex, correct, incorrect } = get()
    const q = questions[currentIndex]
    if (!q || get().userAnswer !== null) return
    const isCorrect = answer === q.expectedTC
    set({
      userAnswer: answer,
      correct: correct + (isCorrect ? 1 : 0),
      incorrect: incorrect + (isCorrect ? 0 : 1),
      currentIndex: currentIndex + 1
    })
    if (currentIndex + 1 >= get().totalQuestions) {
      set({ isComplete: true })
    }
  },

  restart: () => {
    const questions = Array.from({ length: 20 }, generateQuestion)
    set({
      questions,
      currentIndex: 0,
      userAnswer: null,
      correct: 0,
      incorrect: 0,
      isComplete: false
    })
  }
}))
