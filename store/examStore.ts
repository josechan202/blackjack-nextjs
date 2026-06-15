import { create } from 'zustand'
import { CountingSystem } from '@/lib/game/counting'
import { Rank } from '@/lib/game/types'

type ExamTaskType = 'flash' | 'tc'
type CertTier = 'bronze' | 'silver' | 'gold' | null

interface ExamTask {
  type: ExamTaskType
  rank?: Rank
  rc?: number
  decks?: number
  expectedAnswer: number
}

interface ExamState {
  system: CountingSystem
  tasks: ExamTask[]
  currentIndex: number
  userAnswer: number | null
  correct: number
  incorrect: number
  totalMs: number
  shownAt: number | null
  isComplete: boolean
  certTier: CertTier
  totalTasks: number
  start: (system?: CountingSystem) => void
  submit: (answer: number) => void
  next: () => void
}

const generateTask = (system: CountingSystem): ExamTask => {
  const type: ExamTaskType = Math.random() > 0.5 ? 'flash' : 'tc'
  if (type === 'flash') {
    const rank = Object.values(Rank)[Math.floor(Math.random() * 13)] as Rank
    return { type, rank, expectedAnswer: system.tagValue(rank) }
  } else {
    const rc = Math.floor(Math.random() * 21) - 10
    const decks = [1, 1.5, 2, 2.5, 3][Math.floor(Math.random() * 5)]
    return { type, rc, decks, expectedAnswer: Math.round(rc / decks) }
  }
}

const calcCertTier = (accuracy: number, avgMs: number): CertTier => {
  if (accuracy >= 0.95 && avgMs < 3000) return 'gold'
  if (accuracy >= 0.90) return 'silver'
  if (accuracy >= 0.80) return 'bronze'
  return null
}

export const useExamStore = create<ExamState>((set, get) => ({
  system: CountingSystem.hiLo,
  tasks: [],
  currentIndex: 0,
  userAnswer: null,
  correct: 0,
  incorrect: 0,
  totalMs: 0,
  shownAt: null,
  isComplete: false,
  certTier: null,
  totalTasks: 20,

  start: (system) => {
    const sys = system ?? CountingSystem.hiLo
    const tasks = Array.from({ length: 20 }, () => generateTask(sys))
    set({
      system: sys,
      tasks,
      currentIndex: 0,
      userAnswer: null,
      correct: 0,
      incorrect: 0,
      totalMs: 0,
      isComplete: false,
      certTier: null,
      shownAt: Date.now()
    })
  },

  submit: (answer) => {
    const { tasks, currentIndex, correct, incorrect, totalMs, shownAt } = get()
    const task = tasks[currentIndex]
    if (!task || get().userAnswer !== null) return
    const ms = Date.now() - (shownAt ?? Date.now())
    const isCorrect = answer === task.expectedAnswer
    const newCorrect = correct + (isCorrect ? 1 : 0)
    const newIncorrect = incorrect + (isCorrect ? 0 : 1)
    const newIndex = currentIndex + 1
    const done = newIndex >= get().totalTasks

    set({
      userAnswer: answer,
      correct: newCorrect,
      incorrect: newIncorrect,
      totalMs: totalMs + ms
    })

    if (done) {
      const total = newCorrect + newIncorrect
      const accuracy = total > 0 ? newCorrect / total : 0
      const avgMs = (totalMs + ms) / total
      const certTier = calcCertTier(accuracy, avgMs)
      set({ isComplete: true, certTier })

      // Async Supabase save (fire-and-forget, only if cert earned)
      if (certTier) {
        const sys = get().system
        import('@/lib/supabase/repository').then(({ saveCertification, saveDrillResult }) => {
          saveCertification(sys.name, certTier!)
          saveDrillResult('exam', sys.name, accuracy, avgMs)
        }).catch(() => {}) // Ignore errors (no real Supabase in dev)
      }
    } else {
      setTimeout(() => get().next(), 400)
    }
  },

  next: () => {
    const { currentIndex } = get()
    set({ currentIndex: currentIndex + 1, userAnswer: null, shownAt: Date.now() })
  }
}))
