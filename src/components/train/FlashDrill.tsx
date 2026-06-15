'use client'
import { useEffect } from 'react'
import { useFlashDrillStore } from '@/store/flashDrillStore'
import { CardView } from '@/components/game/CardView'
import { Rank, Suit } from '@/lib/game/types'

export function FlashDrill() {
  const store = useFlashDrillStore()
  useEffect(() => { if (!store.currentRank) store.next() }, [])

  if (store.isComplete) {
    const total = store.correct + store.incorrect
    const accuracy = total > 0 ? (store.correct / total * 100) : 0
    return (
      <div className="text-center space-y-4">
        <h2 className="text-white text-3xl font-bold">Done!</h2>
        <p className="text-white text-xl">Accuracy: {accuracy.toFixed(1)}%</p>
        <p className="text-gray-300">Avg: {total > 0 ? (store.totalMs / total).toFixed(0) : 0}ms</p>
        <button onClick={() => store.restart()} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold">
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-8">
      {store.currentRank && (
        <CardView
          card={{
            rank: store.currentRank as Rank,
            suit: Suit.Spades,
            isFaceDown: false,
            id: 'flash',
          }}
          width={100}
          height={140}
        />
      )}
      <p className="text-white/60">{store.shown}/{store.cardCount}</p>
      <div className="flex flex-wrap gap-3 justify-center">
        {[-3,-2,-1,0,1,2,3].map(v => {
          const isAnswer = store.userAnswer === v
          const isCorrect = v === store.expectedTag
          return (
            <button key={v} onClick={() => store.submit(v)}
              disabled={store.userAnswer !== null}
              className={`w-14 h-14 rounded-xl text-white font-bold text-lg transition-colors ${
                isAnswer ? (isCorrect ? 'bg-green-500' : 'bg-red-500') : 'bg-white/20 hover:bg-white/30'
              }`}>
              {v >= 0 ? `+${v}` : v}
            </button>
          )
        })}
      </div>
      <div className="flex gap-6 text-sm">
        <span className="text-green-400">✓ {store.correct}</span>
        <span className="text-red-400">✗ {store.incorrect}</span>
      </div>
    </div>
  )
}
