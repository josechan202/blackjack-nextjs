'use client'
import { useCountingStore } from '@/store/countingStore'
import { useHeatStore } from '@/store/heatStore'
import { Rank } from '@/lib/game/types'
import { CountingEngine } from '@/lib/game/counting'
import { HeatState } from '@/lib/game/heat'

export function CountHUD() {
  const { engine, overlayMode } = useCountingStore()
  const { state: heat } = useHeatStore()

  return (
    <div className="w-64 bg-black/85 backdrop-blur rounded-2xl p-4 shadow-2xl border border-white/10">
      <p className="text-gray-400 text-[10px] mb-2 uppercase tracking-widest">{engine.system.name}</p>
      <div className="flex gap-4 mb-3">
        <div className="text-center">
          <p className="text-gray-500 text-[9px] uppercase tracking-wider mb-0.5">RC</p>
          <p className="text-cyan-400 text-3xl font-black">
            {engine.runningCount >= 0 ? '+' : ''}{engine.runningCount}
          </p>
        </div>
        {overlayMode === 'beginner' && (
          <>
            <div className="text-center">
              <p className="text-gray-500 text-[9px] uppercase tracking-wider mb-0.5">TC</p>
              <p className="text-green-400 text-2xl font-bold">{engine.trueCount.toFixed(1)}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-500 text-[9px] uppercase tracking-wider mb-0.5">Decks</p>
              <p className="text-orange-400 text-2xl font-bold">{engine.decksRemaining.toFixed(1)}</p>
            </div>
          </>
        )}
      </div>
      {overlayMode === 'beginner' && (
        <>
          <p className={`text-[10px] mb-2 ${engine.estimatedEV >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            EV: {(engine.estimatedEV * 100).toFixed(2)}%
          </p>
          <RankDistribution engine={engine} />
          <HeatBar heat={heat} />
        </>
      )}
    </div>
  )
}

function RankDistribution({ engine }: { engine: CountingEngine }) {
  const ranks = [
    Rank.Ace, Rank.Ten, Rank.Nine, Rank.Eight, Rank.Seven,
    Rank.Six, Rank.Five, Rank.Four, Rank.Three, Rank.Two,
  ]
  const max = engine.deckCount * 4
  return (
    <div className="flex gap-0.5 mb-2">
      {ranks.map(r => {
        const count = engine.rankCounts[r] ?? max
        const ratio = count / max
        return (
          <div key={r} className="flex flex-col items-center">
            <span className="text-[7px] text-white">{count}</span>
            <div
              className="w-5 h-8 rounded-sm"
              style={{ background: `hsl(${ratio * 120}, 70%, 50%)` }}
            />
            <span className="text-[9px] text-gray-500">{r}</span>
          </div>
        )
      })}
    </div>
  )
}

function HeatBar({ heat }: { heat: HeatState }) {
  return (
    <div>
      <div className="flex items-center gap-1 mb-1">
        <span className="text-[9px] text-gray-400">Heat: {heat.level}</span>
      </div>
      <div
        className="relative w-full h-2.5 rounded-full overflow-hidden"
        style={{ background: 'linear-gradient(to right, #22c55e 0%, #eab308 50%, #ef4444 100%)' }}
      >
        <div
          className="absolute top-0 h-full w-1 bg-white/80 rounded-full -translate-x-1/2 transition-all"
          style={{ left: `${heat.level}%` }}
        />
      </div>
      {heat.pitBossWatching && (
        <p className="text-orange-400 text-xs mt-1">⚠ Pit boss watching</p>
      )}
      {heat.shuffleUpForced && (
        <p className="text-red-400 text-xs mt-1">🔀 Shuffle up</p>
      )}
    </div>
  )
}
