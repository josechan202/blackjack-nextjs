'use client'
import { useEffect } from 'react'
import { useTCConversionStore } from '@/store/tcConversionStore'

export function TCConversion() {
  const store = useTCConversionStore()
  useEffect(() => { store.restart() }, [])

  const q = store.questions[store.currentIndex]

  if (store.isComplete) {
    const total = store.correct + store.incorrect
    const accuracy = total > 0 ? (store.correct / total * 100) : 0
    return (
      <div className="text-center space-y-4">
        <h2 className="text-white text-3xl font-bold">Done!</h2>
        <p className="text-white text-xl">Accuracy: {accuracy.toFixed(1)}%</p>
        <button onClick={() => store.restart()} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold">
          Try Again
        </button>
      </div>
    )
  }

  if (!q) return <div className="text-white">Loading...</div>

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="bg-white/10 rounded-xl p-6 text-center space-y-2">
        <p className="text-gray-300 text-sm">Running Count</p>
        <p className="text-white text-4xl font-bold">{q.rc >= 0 ? '+' : ''}{q.rc}</p>
        <p className="text-gray-300 text-sm mt-2">Decks Remaining</p>
        <p className="text-white text-4xl font-bold">{q.decks}</p>
        <p className="text-gray-400 text-sm">What is the True Count?</p>
      </div>
      <p className="text-white/60">{store.currentIndex}/{store.totalQuestions}</p>
      <div className="flex flex-wrap gap-2 justify-center">
        {Array.from({length: 21}, (_, i) => i - 10).map(v => (
          <button key={v} onClick={() => store.submit(v)}
            disabled={store.userAnswer !== null}
            className={`w-12 h-12 rounded-lg text-white font-bold hover:bg-white/30 ${
              store.userAnswer === v
                ? (v === q.expectedTC ? 'bg-green-500' : 'bg-red-500')
                : 'bg-white/20'
            }`}>
            {v >= 0 ? `+${v}` : v}
          </button>
        ))}
      </div>
      <div className="flex gap-6 text-sm">
        <span className="text-green-400">✓ {store.correct}</span>
        <span className="text-red-400">✗ {store.incorrect}</span>
      </div>
    </div>
  )
}
