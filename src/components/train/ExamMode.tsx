'use client'
import { useEffect } from 'react'
import { useExamStore } from '@/store/examStore'

export function ExamMode() {
  const store = useExamStore()
  useEffect(() => { store.start() }, [])

  if (store.isComplete) {
    const total = store.correct + store.incorrect
    const accuracy = total > 0 ? (store.correct / total * 100) : 0
    const tierColors = { gold: 'text-yellow-400', silver: 'text-gray-300', bronze: 'text-amber-600' }
    return (
      <div className="text-center space-y-4">
        <h2 className="text-white text-3xl font-bold">Exam Complete!</h2>
        <p className="text-white text-xl">Accuracy: {accuracy.toFixed(1)}%</p>
        {store.certTier ? (
          <p className={`text-2xl font-bold capitalize ${tierColors[store.certTier] ?? 'text-white'}`}>
            {store.certTier} Certification!
          </p>
        ) : (
          <p className="text-red-400">No certification — need 80%+</p>
        )}
        <button onClick={() => store.start()} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold">
          Retry
        </button>
      </div>
    )
  }

  const task = store.tasks[store.currentIndex]
  if (!task) return <div className="text-white text-center">Starting exam...</div>

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-white/60">Question {store.currentIndex + 1}/{store.totalTasks}</p>

      {task.type === 'flash' && task.rank && (
        <>
          <p className="text-gray-300 text-sm">What is the tag for this card?</p>
          <div className="w-28 h-40 bg-white rounded-xl shadow-xl flex items-center justify-center">
            <span className="text-4xl font-bold text-gray-900">{task.rank}</span>
          </div>
        </>
      )}

      {task.type === 'tc' && (
        <div className="bg-white/10 rounded-xl p-6 text-center space-y-2">
          <p className="text-gray-300 text-sm">RC: <span className="text-white font-bold">{task.rc! >= 0 ? '+' : ''}{task.rc}</span></p>
          <p className="text-gray-300 text-sm">Decks: <span className="text-white font-bold">{task.decks}</span></p>
          <p className="text-gray-400 text-sm">True Count?</p>
        </div>
      )}

      <div className="flex flex-wrap gap-2 justify-center">
        {Array.from({length: 21}, (_, i) => i - 10).map(v => (
          <button key={v} onClick={() => store.submit(v)}
            disabled={store.userAnswer !== null}
            className={`w-12 h-12 rounded-lg text-white font-bold hover:bg-white/30 ${
              store.userAnswer === v
                ? (v === task.expectedAnswer ? 'bg-green-500' : 'bg-red-500')
                : 'bg-white/20'
            }`}>
            {v >= 0 ? `+${v}` : v}
          </button>
        ))}
      </div>
    </div>
  )
}
