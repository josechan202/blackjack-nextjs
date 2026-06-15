'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import { useCountingStore } from '@/store/countingStore'
import { useHeatStore } from '@/store/heatStore'
import { HandDisplay } from '@/components/game/HandDisplay'
import { BettingControls } from '@/components/game/BettingControls'
import { ActionButtons } from '@/components/game/ActionButtons'
import { CountHUD } from '@/components/hud/CountHUD'
import { ShoeDisplay } from '@/components/game/ShoeDisplay'
import { ChipStack } from '@/components/game/ChipStack'

export default function PlayPage() {
  const game = useGameStore()
  const counting = useCountingStore()
  const heat = useHeatStore()
  const [showHud, setShowHud] = useState(true)

  const handleBet = (amount: number) => {
    game.placeBet(amount)
    heat.reportBet(amount)
    game.dealInitial(counting.addCard)
  }

  const handleStand = () => {
    game.stand(counting.addCard)
    heat.reportResult(false)
  }

  const startNewRound = () => {
    game.newRound()
    counting.reset()
  }

  return (
    <div className="bg-[#0d3320] flex flex-col h-screen overflow-hidden">
      {/* Table area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Table arc SVG */}
        <svg className="absolute inset-0 w-full h-full z-0" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet">
          <ellipse cx="400" cy="520" rx="380" ry="300" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
          <ellipse cx="400" cy="520" rx="360" ry="280" fill="rgba(0,0,0,0.15)" stroke="none" />
        </svg>

        {/* Shoe display */}
        <div className="absolute top-4 left-6 z-10">
          <ShoeDisplay decksRemaining={counting.engine.decksRemaining} totalDecks={6} />
        </div>

        {/* HUD toggle pill button */}
        <button
          onClick={() => setShowHud(v => !v)}
          className="absolute top-4 right-4 z-30 bg-black/40 hover:bg-black/60 text-white/70 hover:text-white text-xs px-3 py-1.5 rounded-full border border-white/10 transition-all"
        >
          {showHud ? 'Hide HUD' : 'Show HUD'}
        </button>

        {/* HUD panel */}
        {showHud && (
          <div className="absolute top-14 right-4 z-20">
            <CountHUD />
          </div>
        )}

        {/* Dealer zone */}
        <div className="absolute top-[12%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
          <span className="text-white/40 text-xs tracking-[0.2em] uppercase">Dealer</span>
          <HandDisplay hand={game.dealerHand} hideLabel />
        </div>

        {/* Center bet chip stack */}
        {game.currentBet > 0 && game.phase !== 'betting' && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
            <ChipStack amount={game.currentBet} />
          </div>
        )}

        {/* Player zone */}
        <div className="absolute bottom-[22%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
          <HandDisplay hand={game.playerHand} hideLabel />
          <span className="text-white/50 text-xs tracking-widest">YOU · ${game.bankroll}</span>
        </div>

        {/* Result overlay */}
        <AnimatePresence>
          {game.phase === 'roundComplete' && game.message && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
            >
              <div className={`px-10 py-6 rounded-3xl text-4xl font-black shadow-2xl ${
                game.message === 'Win!' || game.message === 'Blackjack!'
                  ? 'bg-green-500/90 text-white'
                  : game.message === 'Bust!' || game.message === 'Lose'
                  ? 'bg-red-600/90 text-white'
                  : 'bg-yellow-500/90 text-gray-900'
              }`}>
                {game.message === 'Blackjack!' ? '🃏 Blackjack!' : game.message}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action bar — fixed at bottom */}
      <div className="bg-[#0a2918]/90 backdrop-blur border-t border-white/5 py-4 px-6 flex justify-center z-30">
        {game.phase === 'betting' && <BettingControls onBet={handleBet} />}
        {game.phase === 'playerTurn' && (
          <ActionButtons
            onHit={() => game.hit(counting.addCard)}
            onStand={handleStand}
          />
        )}
        {game.phase === 'roundComplete' && (
          <button
            onClick={startNewRound}
            className="bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-3 rounded-xl transition-colors"
          >
            Next Round →
          </button>
        )}
      </div>
    </div>
  )
}
