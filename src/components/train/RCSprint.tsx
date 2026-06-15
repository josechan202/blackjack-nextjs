'use client'
import { useEffect } from 'react'
import { useRCSprintStore } from '@/store/rcSprintStore'

export function RCSprint() {
  const store = useRCSprintStore()
  useEffect(() => { store.restart() }, [])

  if (store.isComplete) {
    return (
      <div className="text-center space-y-4">
        <h2 className="text-white text-3xl font-bold">Complete!</h2>
        <p className="text-white text-xl">Checkpoints: {store.correct}/{store.correct + store.incorrect}</p>
        <button onClick={() => store.restart()} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold">
          Try Again
        </button>
      </div>
    )
  }

  const currentCard = store.cards[store.cards.length - 1]

  return (
    <div className="flex flex-col items-center gap-6">
      {currentCard && (
        <div className="w-28 h-40 bg-white rounded-xl shadow-xl flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold">{currentCard.rank}</div>
            <div className="text-xl">{({'clubs':'♣','diamonds':'♦','hearts':'♥','spades':'♠'} as Record<string,string>)[currentCard.suit]}</div>
          </div>
        </div>
      )}
      <p className="text-white/60">Card {store.cardIndex}/{store.totalCards}</p>

      {store.pendingCheckpoint ? (
        <div className="text-center space-y-4">
          <p className="text-yellow-400 font-bold">Checkpoint! What is your running count?</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {Array.from({length: 21}, (_, i) => i - 10).map(v => (
              <button key={v} onClick={() => store.submitCheckpoint(v)}
                className="w-12 h-12 rounded-lg bg-white/20 text-white font-bold hover:bg-white/30">
                {v >= 0 ? `+${v}` : v}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <button onClick={() => store.nextCard()}
          className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700">
          Next Card
        </button>
      )}
    </div>
  )
}
