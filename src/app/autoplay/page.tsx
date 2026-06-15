'use client'

import Link from 'next/link'
import { useAutoplayStore, AutoplaySpeed } from '@/store/autoplayStore'
import { Hand, handTotal } from '@/lib/game/types'

const SUIT_SYMBOL: Record<string, string> = {
  clubs: '♣', diamonds: '♦', hearts: '♥', spades: '♠',
}

function CardText({ hand }: { hand: Hand }) {
  const visible = hand.cards.filter(c => !c.isFaceDown)
  const hidden = hand.cards.filter(c => c.isFaceDown)
  if (hand.cards.length === 0) return <span className="text-white/40 text-lg">—</span>
  return (
    <span className="text-white text-xl font-mono tracking-wide">
      {visible.map(c => `${c.rank}${SUIT_SYMBOL[c.suit] ?? c.suit}`).join(' ')}
      {hidden.length > 0 && ' 🂠'.repeat(hidden.length)}
    </span>
  )
}

function SpeedButton({
  label, value, current, onClick,
}: { label: string; value: AutoplaySpeed; current: AutoplaySpeed; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
        current === value
          ? 'bg-white text-green-900'
          : 'bg-white/10 text-white hover:bg-white/20'
      }`}
    >
      {label}
    </button>
  )
}

export default function AutoplayPage() {
  const {
    isRunning, annotation, playerHand, dealerHand,
    bankroll, currentBet, handsPlayed, speed,
    runningCount, trueCount,
    start, stop, setSpeed,
  } = useAutoplayStore()

  const playerTotal = handTotal(playerHand)
  const dealerTotal = handTotal(dealerHand)

  return (
    <div className="min-h-screen bg-green-900 flex flex-col items-center py-8 px-4">
      {/* Header */}
      <div className="w-full max-w-2xl flex items-center justify-between mb-6">
        <h1 className="text-white text-3xl font-bold tracking-tight">AI Play</h1>
        <Link href="/play" className="text-white/60 hover:text-white text-sm transition-colors">
          ← Back to Play
        </Link>
      </div>

      {/* Annotation card */}
      <div className="w-full max-w-2xl bg-black/40 rounded-2xl p-5 mb-6 min-h-[72px] flex items-center justify-center">
        <p className="text-white/90 text-center text-base font-mono leading-relaxed">{annotation}</p>
      </div>

      {/* RC / TC display */}
      <div className="w-full max-w-2xl flex gap-4 mb-6">
        <div className="flex-1 bg-black/30 rounded-xl p-4 text-center">
          <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Running Count</p>
          <p className={`text-2xl font-bold ${runningCount > 0 ? 'text-green-400' : runningCount < 0 ? 'text-red-400' : 'text-white'}`}>
            {runningCount >= 0 ? '+' : ''}{runningCount}
          </p>
        </div>
        <div className="flex-1 bg-black/30 rounded-xl p-4 text-center">
          <p className="text-white/50 text-xs uppercase tracking-widest mb-1">True Count</p>
          <p className={`text-2xl font-bold ${trueCount > 0 ? 'text-green-400' : trueCount < 0 ? 'text-red-400' : 'text-white'}`}>
            {trueCount >= 0 ? '+' : ''}{trueCount.toFixed(1)}
          </p>
        </div>
      </div>

      {/* Hands */}
      <div className="w-full max-w-2xl bg-black/20 rounded-2xl p-6 mb-6 space-y-5">
        {/* Dealer */}
        <div className="flex items-center justify-between">
          <span className="text-white/60 text-sm font-semibold uppercase tracking-wider w-20">Dealer</span>
          <CardText hand={dealerHand} />
          <span className="text-white/60 text-sm font-mono w-12 text-right">
            {dealerHand.cards.length > 0 ? dealerTotal : ''}
          </span>
        </div>
        <div className="border-t border-white/10" />
        {/* Player */}
        <div className="flex items-center justify-between">
          <span className="text-white/60 text-sm font-semibold uppercase tracking-wider w-20">Player</span>
          <CardText hand={playerHand} />
          <span className="text-white/60 text-sm font-mono w-12 text-right">
            {playerHand.cards.length > 0 ? playerTotal : ''}
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="w-full max-w-2xl flex gap-4 mb-6">
        <div className="flex-1 bg-black/30 rounded-xl p-4 text-center">
          <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Bankroll</p>
          <p className={`text-2xl font-bold ${bankroll >= 1000 ? 'text-green-400' : 'text-red-400'}`}>
            ${bankroll.toFixed(0)}
          </p>
        </div>
        <div className="flex-1 bg-black/30 rounded-xl p-4 text-center">
          <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Current Bet</p>
          <p className="text-2xl font-bold text-yellow-300">${currentBet}</p>
        </div>
        <div className="flex-1 bg-black/30 rounded-xl p-4 text-center">
          <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Hands Played</p>
          <p className="text-2xl font-bold text-white">{handsPlayed}</p>
        </div>
      </div>

      {/* Speed selector */}
      <div className="w-full max-w-2xl mb-6">
        <p className="text-white/50 text-xs uppercase tracking-widest mb-3 text-center">Speed</p>
        <div className="flex gap-3 justify-center">
          <SpeedButton label="Slow" value="slow" current={speed} onClick={() => setSpeed('slow')} />
          <SpeedButton label="Medium" value="medium" current={speed} onClick={() => setSpeed('medium')} />
          <SpeedButton label="Fast" value="fast" current={speed} onClick={() => setSpeed('fast')} />
        </div>
      </div>

      {/* Start / Stop */}
      <div className="w-full max-w-2xl flex justify-center">
        {isRunning ? (
          <button
            onClick={stop}
            className="px-10 py-4 bg-red-600 hover:bg-red-500 text-white font-bold text-lg rounded-2xl transition-colors shadow-lg"
          >
            Stop
          </button>
        ) : (
          <button
            onClick={start}
            className="px-10 py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-lg rounded-2xl transition-colors shadow-lg"
          >
            Start AI Play
          </button>
        )}
      </div>
    </div>
  )
}
