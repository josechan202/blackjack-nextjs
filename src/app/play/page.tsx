'use client'
import { useState } from 'react'
import { useGameStore } from '@/store/gameStore'
import { useCountingStore } from '@/store/countingStore'
import { useHeatStore } from '@/store/heatStore'
import { HandDisplay } from '@/components/game/HandDisplay'
import { BettingControls } from '@/components/game/BettingControls'
import { ActionButtons } from '@/components/game/ActionButtons'
import { CountHUD } from '@/components/hud/CountHUD'

export default function PlayPage() {
  const game = useGameStore()
  const counting = useCountingStore()
  const heat = useHeatStore()
  const [hudVisible, setHudVisible] = useState(true)

  const handleBet = (amount: number) => {
    game.placeBet(amount)
    heat.reportBet(amount)
    game.dealInitial(counting.addCard)
  }

  const handleStand = () => {
    game.stand(counting.addCard)
    heat.reportResult(false)
  }

  return (
    <div className="min-h-screen bg-green-800 flex flex-col items-center justify-between p-4 relative">
      {hudVisible && (
        <div className="absolute top-4 right-4 z-10">
          <CountHUD />
        </div>
      )}
      <button
        onClick={() => setHudVisible(v => !v)}
        className="absolute top-4 left-4 text-white/70 text-sm"
      >
        {hudVisible ? 'Hide HUD' : 'Show HUD'}
      </button>

      <div className="mt-16">
        <HandDisplay hand={game.dealerHand} label="Dealer" />
      </div>

      {game.message && (
        <p className="text-white text-3xl font-bold">{game.message}</p>
      )}

      <div className="mb-8">
        <HandDisplay hand={game.playerHand} label={`You — $${game.bankroll}`} />
        <div className="flex justify-center mt-4">
          {game.phase === 'betting' && <BettingControls onBet={handleBet} />}
          {game.phase === 'playerTurn' && (
            <ActionButtons
              onHit={() => game.hit(counting.addCard)}
              onStand={handleStand}
            />
          )}
          {game.phase === 'roundComplete' && (
            <button
              onClick={() => { game.newRound(); counting.reset() }}
              className="px-6 py-3 bg-white text-green-800 rounded-xl font-bold text-lg hover:bg-gray-100"
            >
              Next Round
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
